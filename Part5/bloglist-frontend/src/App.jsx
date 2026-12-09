import { useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { Box, Stack, Typography } from '@mui/material'
import NavBar from './components/NavBar'
import Notification from './components/Notification'
import BlogList from './components/BlogList'
import BlogView from './components/BlogView'
import CreateBlog from './components/CreateBlog'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import UserProfile from './components/UserProfile'
import EditProfileForm from './components/EditProfileForm'
import Dashboard from './components/Dashboard'
import blogService from './services/blogs'
import loginService from './services/login'
import userService from './services/users'
import commentService from './services/comments'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [notification, setNotification] = useState(null)
  const [search, setSearch] = useState('')

  const notificationTimer = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    let active = true

    blogService
      .getAll(search)
      .then((data) => {
        if (active) setBlogs(data)
      })
      .catch(() => {
        if (active) setBlogs([])
      })

    return () => {
      active = false
    }
  }, [search])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedNoteappUser')

    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
      userService.setToken(loggedUser.token)
      commentService.setToken(loggedUser.token)
    }
  }, [])

  const showNotification = (message, severity = 'success') => {
    if (notificationTimer.current) {
      clearTimeout(notificationTimer.current)
    }

    setNotification({ message, severity })

    notificationTimer.current = setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const addBlog = async (blogObject) => {
    try {
      const returnedBlog = await blogService.create(blogObject)

      setBlogs((prev) => prev.concat(returnedBlog))

      showNotification(
        `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
      )

      navigate('/')
    } catch (err) {
      showNotification(
        err.response?.data?.error || 'Could not create blog.',
        'error',
      )
    }
  }

  const deleteBlog = async (id, { redirect = true } = {}) => {
    if (window.confirm('Remove this blog?')) {
      try {
        await blogService.remove(id)

        setBlogs((prev) => prev.filter((blog) => blog.id !== id))

        if (redirect) {
          navigate('/')
        }
        return true
      } catch (err) {
        showNotification(
          err.response?.data?.error || 'Could not delete blog.',
          'error',
        )
      }
    }
    return false
  }

  const toggleLike = async (blog) => {
    if (!user) return null

    const userId = user.id
    const likedBy = blog.likedBy || []
    const alreadyLiked = userId ? likedBy.includes(userId) : false

    const optimisticBlog = {
      ...blog,
      likes: alreadyLiked
        ? Math.max(0, (blog.likes || 1) - 1)
        : (blog.likes || 0) + 1,
      likedBy: userId
        ? alreadyLiked
          ? likedBy.filter((id) => id !== userId)
          : likedBy.concat(userId)
        : likedBy,
    }

    setBlogs((prev) =>
      prev.map((b) => (b.id === blog.id ? optimisticBlog : b)),
    )

    try {
      const updatedBlog = await blogService.toggleLike(blog.id)
      setBlogs((prev) =>
        prev.map((b) => (b.id === updatedBlog.id ? updatedBlog : b)),
      )
      return updatedBlog
    } catch {
      setBlogs((prev) => prev.map((b) => (b.id === blog.id ? blog : b)))
      showNotification('Could not update like. Please try again.', 'error')
      return null
    }
  }

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const loggedUser = await loginService.login({
        username: username.trim(),
        password,
      })

      window.localStorage.setItem(
        'loggedNoteappUser',
        JSON.stringify(loggedUser),
      )

      blogService.setToken(loggedUser.token)
      userService.setToken(loggedUser.token)
      commentService.setToken(loggedUser.token)
      setUser(loggedUser)

      showNotification(`Welcome ${loggedUser.name}`)

      setUsername('')
      setPassword('')

      navigate('/')
    } catch {
      showNotification('wrong username or password', 'error')
    }
  }

  const handleRegister = async (userData) => {
    await userService.register(userData)

    showNotification('Account created successfully. Please log in.')

    navigate('/login')
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedNoteappUser')
    blogService.setToken(null)
    userService.setToken(null)
    commentService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const handleProfileUpdated = (updatedUser) => {
    const mergedUser = {
      ...user,
      id: updatedUser.id,
      name: updatedUser.name,
    }
    window.localStorage.setItem('loggedNoteappUser', JSON.stringify(mergedUser))
    setUser(mergedUser)
    showNotification('Profile updated successfully')
  }

  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <NavBar user={user} onLogout={handleLogout} />

      <Notification
        message={notification?.message}
        severity={notification?.severity}
      />

      <Box
        component="main"
        id="main"
        tabIndex={-1}
        sx={{ flexGrow: 1, outline: 'none' }}
      >
        <Routes>
          <Route
            path="/"
            element={
              <BlogList
                blogs={blogs}
                user={user}
                search={search}
                onSearch={handleSearch}
                deleteBlog={deleteBlog}
                toggleLike={toggleLike}
              />
            }
          />

          <Route
            path="/blogs/:id"
            element={<BlogView user={user} toggleLike={toggleLike} />}
          />

          <Route
            path="/users/:id"
            element={<UserProfile currentUser={user} />}
          />

          <Route
            path="/profile/edit"
            element={
              user ? (
                <EditProfileForm
                  currentUser={user}
                  onProfileUpdated={handleProfileUpdated}
                />
              ) : (
                <Navigate replace to="/login" />
              )
            }
          />

          <Route
            path="/login"
            element={
              user ? (
                <Navigate replace to="/" />
              ) : (
                <LoginForm
                  username={username}
                  password={password}
                  setUsername={setUsername}
                  setPassword={setPassword}
                  handleLogin={handleLogin}
                />
              )
            }
          />

          <Route
            path="/register"
            element={
              user ? (
                <Navigate replace to="/" />
              ) : (
                <RegisterForm onRegister={handleRegister} />
              )
            }
          />

          <Route
            path="/dashboard"
            element={
              user ? (
                <Dashboard onDeleteBlog={deleteBlog} />
              ) : (
                <Navigate replace to="/login" />
              )
            }
          />

          <Route
            path="/create"
            element={
              user ? (
                <CreateBlog addBlog={addBlog} />
              ) : (
                <Navigate replace to="/login" />
              )
            }
          />
        </Routes>
      </Box>

      <Box
        component="footer"
        sx={{ borderTop: '1px solid', borderColor: 'divider', mt: 4 }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{
            maxWidth: 1180,
            mx: 'auto',
            px: { xs: 2, sm: 3 },
            py: 3,
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Blog List — a calm place to read and write.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Built with the MERN stack
          </Typography>
        </Stack>
      </Box>
    </Box>
  )
}

export default App

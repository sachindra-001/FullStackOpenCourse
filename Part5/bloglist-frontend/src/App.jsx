import { useState, useEffect } from 'react'
import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button } from '@mui/material'
import { Box, Card, CardContent } from '@mui/material'
import Blog from './components/Blog'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [notification, setNotification] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then((blogs) => setBlogs(blogs))
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedNoteappUser')

    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const addBlog = async (blogObject) => {
    const returnedBlog = await blogService.create(blogObject)

    setBlogs(blogs.concat(returnedBlog))

    setNotification(
      `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
    )

    setTimeout(() => {
      setNotification(null)
    }, 5000)

    navigate('/')
  }

  const deleteBlog = async (id) => {
    if (window.confirm('Remove this blog?')) {
      await blogService.remove(id)

      setBlogs(blogs.filter((blog) => blog.id !== id))

      navigate('/')
    }
  }

  const updateLikes = async (blog) => {
    const updatedBlog = await blogService.update(blog.id, blog)

    setBlogs(blogs.map((b) => (b.id === updatedBlog.id ? updatedBlog : b)))
  }

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({
        username,
        password,
      })

      window.localStorage.setItem('loggedNoteappUser', JSON.stringify(user))

      blogService.setToken(user.token)
      setUser(user)

      setNotification(`Welcome ${user.name}`)

      setTimeout(() => {
        setNotification(null)
      }, 5000)

      setUsername('')
      setPassword('')

      navigate('/')
    } catch (exception) {
      setNotification('wrong username or password')

      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedNoteappUser')
    setUser(null)
    navigate('/')
  }
  const BlogList = () => (
    <>
      <h2>blogs</h2>

      <Notification message={notification} />

      {user && (
        <>
          <p>
            {user.name} logged in
            <button onClick={handleLogout}>logout</button>
          </p>
        </>
      )}

      {[...blogs]
        .sort((a, b) => b.likes - a.likes)
        .map((blog) => (
          <Blog key={blog.id} blog={blog} />
        ))}
    </>
  )
  const BlogView = () => {
    const { id } = useParams()

    const blog = blogs.find((b) => b.id === id)

    if (!blog) {
      return null
    }
    return (
      <Box sx={{ maxWidth: 700, margin: '40px auto' }}>
        <Card elevation={4}>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              {blog.title}
            </Typography>

            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              by {blog.author}
            </Typography>

            <Typography component="div" sx={{ marginBottom: 2 }}>
              <Link href={blog.url} target="_blank" rel="noopener noreferrer">
                {blog.url}
              </Link>
            </Typography>

            <Typography variant="body1">Likes: {blog.likes}</Typography>

            {user && (
              <Button
                variant="contained"
                onClick={() =>
                  updateLikes({
                    ...blog,
                    likes: blog.likes + 1,
                  })
                }
                sx={{ marginTop: 2 }}
              >
                Like
              </Button>
            )}

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ marginTop: 3 }}
            >
              Added by {blog.user.name}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    )
  }
  const CreateBlog = () => (
    <div>
      <h2>Create New Blog</h2>

      <BlogForm createBlog={addBlog} />
    </div>
  )
  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Blog List
          </Typography>

          <Button color="inherit" component={Link} to="/">
            Blogs
          </Button>

          {!user && (
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
          )}

          {user && (
            <>
              <Button color="inherit" component={Link} to="/create">
                Create New
              </Button>

              <Typography sx={{ mx: 2 }}>{user.name} logged in</Typography>

              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>

      <Routes>
        <Route path="/" element={<BlogList />} />

        <Route path="/blogs/:id" element={<BlogView />} />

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
                notification={notification}
              />
            )
          }
        />

        <Route
          path="/create"
          element={user ? <CreateBlog /> : <Navigate replace to="/login" />}
        />
      </Routes>
    </div>
  )
}

export default App

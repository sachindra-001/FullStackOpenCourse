import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from '@mui/material'
import userService from '../services/users'
import { PenIcon } from './icons'

const Stat = ({ label, value, sx }) => (
  <Box
    sx={{
      flex: 1,
      px: { xs: 2, sm: 3 },
      py: { xs: 2, sm: 2.5 },
      ...sx,
    }}
  >
    <Typography
      variant="h2"
      component="p"
      sx={{ fontSize: { xs: '1.75rem', sm: '2.25rem' }, lineHeight: 1.1 }}
    >
      {value}
    </Typography>
    <Typography
      variant="caption"
      color="text.secondary"
      sx={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}
    >
      {label}
    </Typography>
  </Box>
)

const Dashboard = ({ onDeleteBlog }) => {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    userService
      .getDashboard()
      .then((data) => {
        if (active) {
          setDashboard(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setError('Could not load dashboard.')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const handleDelete = async (blogId) => {
    if (!onDeleteBlog) return
    const deleted = await onDeleteBlog(blogId, { redirect: false })
    if (!deleted) return

    setDashboard((prev) => {
      if (!prev) return prev
      const updatedBlogs = prev.blogs.filter((b) => b.id !== blogId)
      const totalLikes = updatedBlogs.reduce(
        (sum, b) => sum + (b.likes || 0),
        0,
      )
      return {
        ...prev,
        blogs: updatedBlogs,
        stats: {
          totalBlogs: updatedBlogs.length,
          totalLikes,
        },
      }
    })
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error || !dashboard) {
    return (
      <Box sx={{ maxWidth: 900, mx: 'auto', mt: 4, px: 2 }}>
        <Alert severity="error">{error || 'Dashboard unavailable'}</Alert>
      </Box>
    )
  }

  const { user, stats, blogs } = dashboard
  const displayName = user.name || user.username

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', my: { xs: 3, sm: 5 }, px: 2 }}>
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="overline"
          color="primary"
          sx={{ letterSpacing: '0.12em' }}
        >
          Dashboard
        </Typography>
        <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '2rem', sm: '2.5rem' } }}>
          Your writing room
        </Typography>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2.5}
            sx={{
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Avatar
                src={user.avatarUrl || undefined}
                alt={displayName}
                sx={{ width: 64, height: 64, fontSize: 24 }}
              >
                {displayName.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h4" component="p">
                  {displayName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  @{user.username}
                </Typography>
                {user.title && (
                  <Typography variant="body2" color="primary">
                    {user.title}
                  </Typography>
                )}
              </Box>
            </Stack>

            <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Button variant="outlined" component={Link} to="/profile/edit">
                Edit Profile
              </Button>
              <Button
                variant="text"
                component={Link}
                to={`/users/${user.id}`}
              >
                Public Profile
              </Button>
            </Stack>
          </Stack>

          {user.bio && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 2, maxWidth: 640 }}
            >
              {user.bio}
            </Typography>
          )}
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          divider={
            <Divider
              orientation="vertical"
              flexItem
              sx={{ display: { xs: 'none', sm: 'block' } }}
            />
          }
        >
          <Stat
            label="Blogs"
            value={stats.totalBlogs}
            sx={{
              borderBottom: { xs: '1px solid', sm: 'none' },
              borderColor: 'divider',
            }}
          />
          <Stat
            label="Likes"
            value={stats.totalLikes}
            sx={{
              borderBottom: { xs: '1px solid', sm: 'none' },
              borderColor: 'divider',
            }}
          />
          <Stat
            label="Followers"
            value={stats.totalFollowers ?? (user.followers || []).length}
            sx={{
              borderBottom: { xs: '1px solid', sm: 'none' },
              borderColor: 'divider',
            }}
          />
          <Stat
            label="Following"
            value={stats.totalFollowing ?? (user.following || []).length}
          />
        </Stack>
      </Card>

      <Card>
        <CardContent>
          <Stack
            direction="row"
            spacing={2}
            sx={{
              mb: 1.5,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="h5" component="h2">
              Your Published Blogs
            </Typography>
            <Button
              variant="contained"
              size="small"
              component={Link}
              to="/create"
              startIcon={<PenIcon />}
            >
              Create New Blog
            </Button>
          </Stack>
          <Divider />

          {blogs.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 3 }}>
              You haven&apos;t published any blogs yet.
            </Typography>
          ) : (
            <Stack divider={<Divider />}>
              {blogs.map((blog) => (
                <Stack
                  key={blog.id}
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 1, sm: 2 }}
                  sx={{
                    py: 1.75,
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography
                      variant="subtitle1"
                      component={Link}
                      to={`/blogs/${blog.id}`}
                      sx={{
                        fontWeight: 600,
                        color: 'text.primary',
                        textDecoration: 'none',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      {blog.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Author: {blog.author || displayName} · Likes:{' '}
                      {blog.likes ?? 0}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1} sx={{ flexShrink: 0 }}>
                    <Button
                      size="small"
                      component={Link}
                      to={`/blogs/${blog.id}`}
                    >
                      View
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDelete(blog.id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}

export default Dashboard

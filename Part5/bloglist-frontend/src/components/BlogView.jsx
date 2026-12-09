import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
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
import blogService from '../services/blogs'
import CommentSection from './CommentSection'
import { ArrowLeftIcon, ExternalLinkIcon, HeartIcon } from './icons'

const BlogView = ({ user, toggleLike }) => {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    blogService
      .getById(id)
      .then((data) => {
        if (active) {
          setBlog(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setError('Could not load this blog.')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error || !blog) {
    return (
      <Box sx={{ maxWidth: 760, mx: 'auto', mt: 4, px: 2 }}>
        <Alert severity="error">{error || 'Blog not found'}</Alert>
      </Box>
    )
  }

  const hasLiked = Boolean(
    user?.id &&
      (blog.likedBy || []).some(
        (likedId) =>
          (typeof likedId === 'string' ? likedId : likedId.id) === user.id,
      ),
  )

  const handleLike = async () => {
    const updatedBlog = await toggleLike(blog)
    if (updatedBlog) setBlog(updatedBlog)
  }

  const authorName =
    blog.author || blog.user?.name || blog.user?.username || 'Unknown'
  const addedByName = blog.user?.name || blog.user?.username || 'Unknown'

  return (
    <Box sx={{ maxWidth: 760, mx: 'auto', px: 2, py: { xs: 3, sm: 5 } }}>
      <Button
        component={Link}
        to="/"
        startIcon={<ArrowLeftIcon />}
        sx={{ color: 'text.secondary', mb: 2, ml: -1 }}
      >
        All blogs
      </Button>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, sm: 4.5 } }}>
          <Typography
            variant="overline"
            color="primary"
            sx={{ letterSpacing: '0.12em' }}
          >
            Article
          </Typography>

          <Typography
            variant="h1"
            component="h1"
            sx={{ fontSize: { xs: '1.9rem', sm: '2.5rem' }, mt: 0.5 }}
          >
            {blog.title}
          </Typography>

          <Stack
            direction="row"
            spacing={1.5}
            sx={{ mt: 2.5, alignItems: 'center' }}
          >
            <Avatar
              src={blog.user?.avatarUrl || undefined}
              alt={authorName}
              sx={{ width: 40, height: 40, fontSize: 16 }}
            >
              {authorName.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="body2" fontWeight={600}>
                {blog.user?.id ? (
                  <Link
                    to={`/users/${blog.user.id}`}
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    {authorName}
                  </Link>
                ) : (
                  authorName
                )}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Added by {addedByName}
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ my: 3 }} />

          {blog.content && (
            <Typography
              variant="body1"
              sx={{ whiteSpace: 'pre-wrap', fontSize: '1.0625rem' }}
            >
              {blog.content}
            </Typography>
          )}

          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: 'rgba(49, 94, 75, 0.05)',
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
              }}
            >
              <Button
                variant="text"
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                endIcon={<ExternalLinkIcon />}
                sx={{ px: 0.5, wordBreak: 'break-all' }}
              >
                {blog.url}
              </Button>

              {user && (
                <Button
                  variant={hasLiked ? 'contained' : 'outlined'}
                  onClick={handleLike}
                  startIcon={<HeartIcon filled={hasLiked} />}
                  sx={{ flexShrink: 0 }}
                >
                  {hasLiked ? 'Liked' : 'Like'}
                </Button>
              )}
            </Stack>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            {blog.likes ?? 0} {blog.likes === 1 ? 'like' : 'likes'}
          </Typography>
        </CardContent>
      </Card>

      <CommentSection blogId={blog.id} currentUser={user} />
    </Box>
  )
}

export default BlogView

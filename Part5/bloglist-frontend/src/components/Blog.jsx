import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Button,
  Card,
  CardContent,
  Link as MuiLink,
  Stack,
  Typography,
} from '@mui/material'
import { HeartIcon } from './icons'

const Blog = ({ blog, deleteBlog, user, updateLikes, toggleLike }) => {
  const [visible, setVisible] = useState(false)

  const canDelete =
    blog.user &&
    user &&
    ((blog.user.id && blog.user.id === user.id) ||
      (blog.user.username && blog.user.username === user.username))

  const likedBy = blog.likedBy || []
  const hasLiked = Boolean(
    user?.id &&
      likedBy.some((id) => (typeof id === 'string' ? id : id.id) === user.id),
  )

  const handleLike = () => {
    if (toggleLike) {
      toggleLike(blog)
      return
    }
    if (updateLikes) {
      updateLikes({ ...blog, likes: (blog.likes || 0) + 1 })
    }
  }

  const authorName =
    blog.author || blog.user?.name || blog.user?.username || 'Unknown'

  return (
    <Card
      component="article"
      sx={{
        mb: 2.5,
        transition: 'border-color 160ms ease, box-shadow 160ms ease',
        '&:hover': {
          borderColor: 'rgba(166, 63, 36, 0.4)',
          boxShadow: '0 14px 34px rgba(33, 28, 23, 0.08)',
        },
      }}
    >
      <CardContent>
        <Typography
          variant="h4"
          component={RouterLink}
          to={`/blogs/${blog.id}`}
          sx={{
            display: 'inline-block',
            color: 'text.primary',
            textDecoration: 'none',
            '&:hover': { color: 'primary.main' },
          }}
        >
          {blog.title}
        </Typography>

        <Stack
          direction="row"
          spacing={0.75}
          sx={{ mt: 1, alignItems: 'center', flexWrap: 'wrap' }}
        >
          <Typography variant="body2" color="text.secondary">
            by
          </Typography>
          {blog.user?.id ? (
            <Typography
              variant="body2"
              component={RouterLink}
              to={`/users/${blog.user.id}`}
              sx={{
                fontWeight: 600,
                color: 'text.primary',
                textDecoration: 'none',
                '&:hover': { color: 'primary.main' },
              }}
            >
              {authorName}
            </Typography>
          ) : (
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {authorName}
            </Typography>
          )}
          <Typography variant="body2" color="text.secondary">
            · {blog.likes ?? 0} likes
          </Typography>
        </Stack>

        {blog.content && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {blog.content}
          </Typography>
        )}

        <Stack
          direction="row"
          sx={{ mt: 2, alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            {user && (
              <Button
                size="small"
                variant={hasLiked ? 'contained' : 'text'}
                onClick={handleLike}
                startIcon={<HeartIcon filled={hasLiked} />}
                sx={
                  hasLiked
                    ? undefined
                    : { color: 'text.secondary', px: 1.25 }
                }
              >
                {hasLiked ? 'Liked' : 'Like'}
              </Button>
            )}
            <Typography variant="caption" color="text.secondary">
              {blog.likes ?? 0}
            </Typography>
          </Stack>

          <Button
            size="small"
            onClick={() => setVisible(!visible)}
            aria-expanded={visible}
            sx={{ color: 'text.secondary' }}
          >
            {visible ? 'Hide details' : 'View details'}
          </Button>
        </Stack>

        {visible && (
          <Box
            sx={{
              mt: 2,
              pt: 2,
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography
              variant="overline"
              color="text.secondary"
              sx={{ letterSpacing: '0.08em' }}
            >
              Link
            </Typography>
            <Typography component="div" variant="body2" sx={{ mt: 0.5 }}>
              <MuiLink
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ wordBreak: 'break-all' }}
              >
                {blog.url}
              </MuiLink>
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              likes {blog.likes ?? 0}
            </Typography>

            {canDelete && (
              <Button
                size="small"
                color="error"
                onClick={() => deleteBlog(blog.id)}
                sx={{ mt: 1.5, px: 1.25 }}
              >
                remove
              </Button>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

export default Blog

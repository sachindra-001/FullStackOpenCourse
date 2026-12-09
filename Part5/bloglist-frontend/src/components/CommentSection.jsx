import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import commentService from '../services/comments'

const CommentSection = ({ blogId, currentUser }) => {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const [editingId, setEditingId] = useState(null)
  const [editingContent, setEditingContent] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    commentService
      .getByBlogId(blogId)
      .then((data) => {
        if (active) {
          setComments(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setError('Could not load comments.')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [blogId])

  const handleAddComment = async (event) => {
    event.preventDefault()
    const trimmed = newComment.trim()
    if (!trimmed) return

    setSubmitting(true)
    setError(null)
    try {
      const created = await commentService.create(blogId, trimmed)
      setComments((prev) => [created, ...prev])
      setNewComment('')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add comment.')
    } finally {
      setSubmitting(false)
    }
  }

  const startEdit = (comment) => {
    setEditingId(comment.id)
    setEditingContent(comment.content)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingContent('')
  }

  const handleSaveEdit = async (commentId) => {
    const trimmed = editingContent.trim()
    if (!trimmed) return

    setError(null)
    try {
      const updated = await commentService.update(commentId, trimmed)
      setComments((prev) =>
        prev.map((c) => (c.id === commentId ? updated : c)),
      )
      cancelEdit()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update comment.')
    }
  }

  const handleDelete = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return

    setError(null)
    try {
      await commentService.remove(commentId)
      setComments((prev) => prev.filter((c) => c.id !== commentId))
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete comment.')
    }
  }

  const isCommentOwner = (comment) => {
    if (!currentUser || !comment.user) return false
    return (
      (currentUser.id && currentUser.id === comment.user.id) ||
      currentUser.username === comment.user.username
    )
  }

  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Stack
          direction="row"
          spacing={1}
          sx={{ mb: 2.5, alignItems: 'center' }}
        >
          <Typography variant="h5">Comments</Typography>
          <Chip label={comments.length} size="small" variant="outlined" />
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {currentUser ? (
          <Box component="form" onSubmit={handleAddComment} sx={{ mb: 3 }}>
            <Stack spacing={1.5}>
              <TextField
                label="Add a comment"
                placeholder="Share your thoughts..."
                value={newComment}
                onChange={({ target }) => setNewComment(target.value)}
                multiline
                rows={2}
                fullWidth
                slotProps={{ htmlInput: { maxLength: 1000 } }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  variant="contained"
                  type="submit"
                  disabled={submitting || !newComment.trim()}
                >
                  {submitting ? 'Posting...' : 'Post Comment'}
                </Button>
              </Box>
            </Stack>
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            <Link to="/login">Log in</Link> to leave a comment.
          </Typography>
        )}

        <Divider sx={{ mb: 2.5 }} />

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
            <CircularProgress size={28} />
          </Box>
        ) : comments.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No comments yet. Be the first to comment!
          </Typography>
        ) : (
          <Stack spacing={2.5}>
            {comments.map((comment) => {
              const authorName =
                comment.user?.name || comment.user?.username || 'Anonymous'
              const isEdited =
                comment.updatedAt &&
                comment.createdAt &&
                comment.updatedAt !== comment.createdAt

              return (
                <Box key={comment.id}>
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                      <Avatar
                        src={comment.user?.avatarUrl || undefined}
                        alt={authorName}
                        sx={{ width: 34, height: 34, fontSize: 14 }}
                      >
                        {authorName.charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600}>
                          {comment.user?.id ? (
                            <Link
                              to={`/users/${comment.user.id}`}
                              style={{
                                textDecoration: 'none',
                                color: 'inherit',
                              }}
                            >
                              {authorName}
                            </Link>
                          ) : (
                            authorName
                          )}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {comment.createdAt
                            ? new Date(comment.createdAt).toLocaleString()
                            : ''}
                          {isEdited ? ' (edited)' : ''}
                        </Typography>
                      </Box>
                    </Stack>

                    {isCommentOwner(comment) && editingId !== comment.id && (
                      <Stack direction="row" spacing={0.5}>
                        <Button size="small" onClick={() => startEdit(comment)}>
                          Edit
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => handleDelete(comment.id)}
                        >
                          Delete
                        </Button>
                      </Stack>
                    )}
                  </Stack>

                  {editingId === comment.id ? (
                    <Box sx={{ mt: 1.5 }}>
                      <TextField
                        value={editingContent}
                        onChange={({ target }) =>
                          setEditingContent(target.value)
                        }
                        multiline
                        rows={2}
                        fullWidth
                        size="small"
                      />
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ mt: 1, justifyContent: 'flex-end' }}
                      >
                        <Button size="small" onClick={cancelEdit}>
                          Cancel
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => handleSaveEdit(comment.id)}
                          disabled={!editingContent.trim()}
                        >
                          Save
                        </Button>
                      </Stack>
                    </Box>
                  ) : (
                    <Typography
                      variant="body2"
                      sx={{ mt: 1.25, pl: 5.75, whiteSpace: 'pre-wrap' }}
                    >
                      {comment.content}
                    </Typography>
                  )}

                  <Divider sx={{ mt: 2 }} />
                </Box>
              )
            })}
          </Stack>
        )}
      </CardContent>
    </Card>
  )
}

export default CommentSection

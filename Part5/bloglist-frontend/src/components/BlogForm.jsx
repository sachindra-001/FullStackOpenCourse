import { useState } from 'react'
import { Box, Button, Stack, TextField } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [content, setContent] = useState('')

  const addBlog = (event) => {
    event.preventDefault()

    createBlog({
      title,
      author,
      url,
      content,
      likes: 0,
    })

    setTitle('')
    setAuthor('')
    setUrl('')
    setContent('')
  }

  return (
    <Box component="form" onSubmit={addBlog} noValidate>
      <Stack spacing={2.5}>
        <TextField
          label="Title"
          placeholder="A clear, memorable headline"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          fullWidth
        />

        <TextField
          label="Author"
          placeholder="Who wrote it?"
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
          fullWidth
        />

        <TextField
          label="URL"
          placeholder="https://example.com/article"
          value={url}
          onChange={({ target }) => setUrl(target.value)}
          fullWidth
        />

        <TextField
          label="Content"
          placeholder="Paste or write the article here..."
          value={content}
          onChange={({ target }) => setContent(target.value)}
          multiline
          minRows={5}
          fullWidth
        />

        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit" variant="contained" size="large">
            Create Blog
          </Button>
        </Box>
      </Stack>
    </Box>
  )
}

export default BlogForm

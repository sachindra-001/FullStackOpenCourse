import { Box, Chip, Stack, Typography } from '@mui/material'
import Blog from './Blog'
import SearchBar from './SearchBar'
import EmptyState from './EmptyState'

const BlogList = ({ blogs, user, search, onSearch, deleteBlog, toggleLike }) => {
  const sortedBlogs = [...blogs].sort(
    (first, second) => (second.likes || 0) - (first.likes || 0),
  )

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', px: 2, py: { xs: 3, sm: 5 } }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{
          mb: 3,
          alignItems: { xs: 'flex-start', sm: 'flex-end' },
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography
            variant="overline"
            color="primary"
            sx={{ letterSpacing: '0.12em' }}
          >
            The journal
          </Typography>
          <Typography
            variant="h1"
            component="h1"
            sx={{ fontSize: { xs: '2.1rem', sm: '2.75rem' } }}
          >
            Blogs
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            Essays, notes, and ideas from the community.
          </Typography>
        </Box>

        <Chip
          label={`${blogs.length} ${blogs.length === 1 ? 'post' : 'posts'}`}
          size="small"
          variant="outlined"
          sx={{ flexShrink: 0 }}
        />
      </Stack>

      <SearchBar onSearch={onSearch} />

      {blogs.length === 0 ? (
        <EmptyState
          title={search ? 'Nothing found' : 'No blogs yet'}
          description={
            search
              ? `No blogs match "${search}". Try a different title, author, or keyword.`
              : 'Be the first to publish a post and start the conversation.'
          }
        />
      ) : (
        sortedBlogs.map((blog) => (
          <Blog
            key={blog.id}
            blog={blog}
            user={user}
            deleteBlog={deleteBlog}
            toggleLike={toggleLike}
          />
        ))
      )}
    </Box>
  )
}

export default BlogList

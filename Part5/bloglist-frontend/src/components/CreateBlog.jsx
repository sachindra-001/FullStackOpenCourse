import { Box, Card, CardContent, Typography } from '@mui/material'
import BlogForm from './BlogForm'

const CreateBlog = ({ addBlog }) => (
  <Box sx={{ maxWidth: 720, mx: 'auto', px: 2, py: { xs: 3, sm: 5 } }}>
    <Box sx={{ mb: 3 }}>
      <Typography
        variant="overline"
        color="primary"
        sx={{ letterSpacing: '0.12em' }}
      >
        New post
      </Typography>
      <Typography
        variant="h1"
        component="h1"
        sx={{ fontSize: { xs: '2rem', sm: '2.5rem' } }}
      >
        Write something worth reading
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
        Share a link and a few words about why it matters.
      </Typography>
    </Box>

    <Card>
      <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
        <BlogForm createBlog={addBlog} />
      </CardContent>
    </Card>
  </Box>
)

export default CreateBlog

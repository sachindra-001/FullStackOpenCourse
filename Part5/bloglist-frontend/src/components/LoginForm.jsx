import { Link } from 'react-router-dom'
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import BrandMark from './BrandMark'

const LoginForm = ({
  username,
  password,
  setUsername,
  setPassword,
  handleLogin,
}) => {
  return (
    <Box sx={{ maxWidth: 440, mx: 'auto', px: 2, py: { xs: 5, sm: 8 } }}>
      <Card>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack spacing={3}>
            <Stack spacing={1.25} sx={{ alignItems: 'center', textAlign: 'center' }}>
              <BrandMark size={40} />
              <Typography variant="h3">Welcome back</Typography>
              <Typography variant="body2" color="text.secondary">
                Log in to publish, comment, and follow writers.
              </Typography>
            </Stack>

            <Box component="form" onSubmit={handleLogin}>
              <Stack spacing={2.5}>
                <TextField
                  label="Username"
                  value={username}
                  onChange={({ target }) => setUsername(target.value)}
                  autoComplete="username"
                  fullWidth
                />

                <TextField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={({ target }) => setPassword(target.value)}
                  autoComplete="current-password"
                  fullWidth
                />

                <Button type="submit" variant="contained" size="large" fullWidth>
                  Login
                </Button>
              </Stack>
            </Box>

            <Divider />

            <Typography variant="body2" sx={{ textAlign: 'center' }}>
              Don&apos;t have an account?{' '}
              <Link to="/register">Create one</Link>
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}

export default LoginForm

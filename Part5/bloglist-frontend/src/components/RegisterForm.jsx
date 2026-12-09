import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Alert,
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

const RegisterForm = ({ onRegister }) => {
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    const trimmedUsername = username.trim()

    if (trimmedUsername.length < 3 || password.length < 3) {
      setError('Username and password must be at least 3 characters long.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)

    try {
      await onRegister({
        username: trimmedUsername,
        name: name.trim(),
        password,
      })
    } catch (err) {
      setError(err.response?.data?.error || 'Could not create account.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Box sx={{ maxWidth: 440, mx: 'auto', px: 2, py: { xs: 5, sm: 8 } }}>
      <Card>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack spacing={3}>
            <Stack spacing={1.25} sx={{ alignItems: 'center', textAlign: 'center' }}>
              <BrandMark size={40} />
              <Typography variant="h3">Create your account</Typography>
              <Typography variant="body2" color="text.secondary">
                Join the journal and start sharing your writing.
              </Typography>
            </Stack>

            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  label="Name"
                  placeholder="Optional"
                  value={name}
                  onChange={({ target }) => setName(target.value)}
                  autoComplete="name"
                  fullWidth
                />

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
                  autoComplete="new-password"
                  fullWidth
                />

                <TextField
                  label="Confirm Password"
                  type="password"
                  value={confirmPassword}
                  onChange={({ target }) => setConfirmPassword(target.value)}
                  autoComplete="new-password"
                  fullWidth
                />

                <Button
                  variant="contained"
                  type="submit"
                  size="large"
                  fullWidth
                  disabled={submitting}
                >
                  {submitting ? 'Creating...' : 'Create Account'}
                </Button>
              </Stack>
            </Box>

            <Divider />

            <Typography variant="body2" sx={{ textAlign: 'center' }}>
              Already have an account? <Link to="/login">Log in</Link>
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}

export default RegisterForm


import {
  TextField,
  Button,
  Box,
  Typography
} from '@mui/material'

const LoginForm = ({
  username,
  password,
  setUsername,
  setPassword,
  handleLogin
}) => {
  return (
    <Box
      component="form"
      onSubmit={handleLogin}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        maxWidth: 400,
        margin: '30px auto',
        padding: 3,
        boxShadow: 3,
        borderRadius: 2
      }}
    >
      <Typography variant="h5">
        Login
      </Typography>

      <TextField
        label="Username"
        value={username}
        onChange={({ target }) => setUsername(target.value)}
      />

      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={({ target }) => setPassword(target.value)}
      />

      <Button
        variant="contained"
        type="submit"
      >
        Login
      </Button>
    </Box>
  )
}

export default LoginForm


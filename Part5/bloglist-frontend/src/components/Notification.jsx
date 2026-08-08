import './index.css'
import { Alert, Box } from '@mui/material'
const Notification = ({ message }) => {
  if (message === null) {
    return null
  }

  return (
    <Box sx={{ margin: 2 }}>
      <Alert severity="success">{message}</Alert>
    </Box>
  )
}

export default Notification

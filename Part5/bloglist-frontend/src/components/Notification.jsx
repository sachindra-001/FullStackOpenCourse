import { Alert, Snackbar } from '@mui/material'

const Notification = ({ message, severity = 'success' }) => (
  <Snackbar
    open={Boolean(message)}
    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    sx={{ bottom: { xs: 16, sm: 24 } }}
  >
    <Alert
      severity={severity}
      variant="filled"
      elevation={6}
      sx={{ minWidth: 260, maxWidth: 480 }}
    >
      {message}
    </Alert>
  </Snackbar>
)

export default Notification

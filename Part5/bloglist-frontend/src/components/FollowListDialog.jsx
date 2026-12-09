import { Link } from 'react-router-dom'
import {
  Avatar,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material'

const FollowListDialog = ({ open, title, users, onClose }) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
    <DialogTitle sx={{ pb: 1 }}>
      {title}
      <Typography variant="body2" color="text.secondary">
        {users.length === 0
          ? 'No readers yet'
          : `${users.length} ${users.length === 1 ? 'person' : 'people'}`}
      </Typography>
    </DialogTitle>
    <DialogContent dividers sx={{ px: 1 }}>
      {users.length === 0 ? (
        <Box sx={{ px: 2, py: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Nobody here yet.
          </Typography>
        </Box>
      ) : (
        <List disablePadding>
          {users.map((person) => {
            const displayName = person.name || person.username || 'Unknown'

            return (
              <ListItemButton
                key={person.id}
                component={Link}
                to={`/users/${person.id}`}
                onClick={onClose}
                sx={{ borderRadius: 2 }}
              >
                <ListItemAvatar>
                  <Avatar
                    src={person.avatarUrl || undefined}
                    alt={displayName}
                  >
                    {displayName.charAt(0).toUpperCase()}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={displayName}
                  secondary={`@${person.username}`}
                />
              </ListItemButton>
            )
          })}
        </List>
      )}
    </DialogContent>
  </Dialog>
)

export default FollowListDialog

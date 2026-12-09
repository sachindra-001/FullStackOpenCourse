import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import userService from '../services/users'

const EditProfileForm = ({ currentUser, onProfileUpdated }) => {
  const navigate = useNavigate()
  const [profileId, setProfileId] = useState(currentUser?.id || '')
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [bio, setBio] = useState('')
  const [location, setLocation] = useState('')
  const [website, setWebsite] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    const loadProfile = async () => {
      try {
        let userData = null
        if (currentUser?.id) {
          userData = await userService.getById(currentUser.id)
        } else if (currentUser?.username) {
          const allUsers = await userService.getAll()
          userData = allUsers.find((u) => u.username === currentUser.username)
        }

        if (active && userData) {
          setProfileId(userData.id)
          setName(userData.name || '')
          setTitle(userData.title || '')
          setBio(userData.bio || '')
          setLocation(userData.location || '')
          setWebsite(userData.website || '')
          setAvatarUrl(userData.avatarUrl || '')
        }
      } catch {
        if (active) {
          setError('Failed to load your profile details.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProfile()
    return () => {
      active = false
    }
  }, [currentUser])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!profileId) return

    setSaving(true)
    setError(null)
    try {
      const updatedUser = await userService.updateProfile(profileId, {
        name,
        title,
        bio,
        location,
        website,
        avatarUrl,
      })
      onProfileUpdated(updatedUser)
      navigate(`/users/${profileId}`)
    } catch (err) {
      setError(
        err.response?.data?.error || 'Could not update profile. Please try again.',
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    )
  }

  const previewName = name || currentUser?.name || currentUser?.username || 'You'

  return (
    <Box sx={{ maxWidth: 640, mx: 'auto', my: { xs: 3, sm: 5 }, px: 2 }}>
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="overline"
          color="primary"
          sx={{ letterSpacing: '0.12em' }}
        >
          Profile
        </Typography>
        <Typography variant="h2" component="h1">
          Edit your profile
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          This is how readers will see you across the journal.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2.5 }}>
              {error}
            </Alert>
          )}

          <Stack
            direction="row"
            spacing={2}
            sx={{
              mb: 3,
              pb: 3,
              alignItems: 'center',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Avatar
              src={avatarUrl || undefined}
              alt={previewName}
              sx={{ width: 56, height: 56, fontSize: 22 }}
            >
              {previewName.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                {previewName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {title || 'Add a headline to introduce yourself'}
              </Typography>
            </Box>
          </Stack>

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
              <TextField
                label="Display Name"
                value={name}
                onChange={({ target }) => setName(target.value)}
                autoComplete="name"
                fullWidth
              />
              <TextField
                label="Headline / Title"
                placeholder="e.g. Full Stack Developer"
                value={title}
                onChange={({ target }) => setTitle(target.value)}
                fullWidth
              />
              <TextField
                label="Bio"
                placeholder="Tell readers about yourself..."
                value={bio}
                onChange={({ target }) => setBio(target.value)}
                multiline
                rows={3}
                slotProps={{ htmlInput: { maxLength: 300 } }}
                helperText={`${bio.length}/300`}
                fullWidth
              />
              <TextField
                label="Location"
                placeholder="e.g. Bengaluru, India"
                value={location}
                onChange={({ target }) => setLocation(target.value)}
                autoComplete="address-level2"
                fullWidth
              />
              <TextField
                label="Website"
                placeholder="https://yourwebsite.com"
                value={website}
                onChange={({ target }) => setWebsite(target.value)}
                autoComplete="url"
                fullWidth
              />
              <TextField
                label="Avatar Image URL"
                placeholder="https://example.com/avatar.jpg"
                value={avatarUrl}
                onChange={({ target }) => setAvatarUrl(target.value)}
                fullWidth
              />

              <Stack
                direction="row"
                spacing={2}
                sx={{ pt: 1, justifyContent: 'flex-end' }}
              >
                <Button
                  variant="outlined"
                  onClick={() => navigate(`/users/${profileId}`)}
                  disabled={saving}
                >
                  Cancel
                </Button>
                <Button variant="contained" type="submit" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </Stack>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default EditProfileForm

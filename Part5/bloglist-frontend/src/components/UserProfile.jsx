import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from '@mui/material'
import userService from '../services/users'
import FollowListDialog from './FollowListDialog'
import { ExternalLinkIcon } from './icons'

const safeUrl = (url) => {
  if (!url) return null
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }
  return `https://${url}`
}

const UserProfile = ({ currentUser }) => {
  const { id } = useParams()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionError, setActionError] = useState(null)
  const [followBusy, setFollowBusy] = useState(false)
  const [dialog, setDialog] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    setActionError(null)

    userService
      .getById(id)
      .then((data) => {
        if (active) {
          setProfile(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setError('Could not load user profile.')
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (error || !profile) {
    return (
      <Box sx={{ maxWidth: 860, mx: 'auto', mt: 4, px: 2 }}>
        <Alert severity="error">{error || 'User not found'}</Alert>
      </Box>
    )
  }

  const followers = profile.followers || []
  const following = profile.following || []

  const isOwnProfile =
    currentUser &&
    (currentUser.id === profile.id ||
      currentUser.username === profile.username)

  const isFollowing =
    currentUser &&
    followers.some((person) => person.id === currentUser.id)

  const displayName = profile.name || profile.username
  const websiteHref = safeUrl(profile.website)

  const handleFollowToggle = async () => {
    setFollowBusy(true)
    setActionError(null)
    try {
      const result = isFollowing
        ? await userService.unfollowUser(profile.id)
        : await userService.followUser(profile.id)

      setProfile(result.profile)
    } catch (err) {
      setActionError(
        err.response?.data?.error || 'Could not update follow status.',
      )
    } finally {
      setFollowBusy(false)
    }
  }

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', my: { xs: 3, sm: 5 }, px: 2 }}>
      <Card sx={{ mb: 3, overflow: 'hidden' }}>
        <Box
          sx={{
            height: { xs: 72, sm: 96 },
            background:
              'linear-gradient(120deg, #315E4B 0%, #244738 45%, #A63F24 140%)',
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              inset: 0,
              background:
                'repeating-linear-gradient(135deg, rgba(255,248,240,0.07) 0 2px, transparent 2px 14px)',
            },
          }}
        />

        <CardContent sx={{ pt: 0 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 2, sm: 3 }}
            sx={{
              mt: { xs: -4, sm: -5 },
              alignItems: { xs: 'flex-start', sm: 'flex-end' },
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" spacing={2.5} sx={{ alignItems: 'flex-end' }}>
              <Avatar
                src={profile.avatarUrl || undefined}
                alt={displayName}
                sx={{
                  width: { xs: 80, sm: 96 },
                  height: { xs: 80, sm: 96 },
                  fontSize: { xs: 30, sm: 36 },
                  border: '4px solid',
                  borderColor: 'background.paper',
                  boxShadow: '0 8px 24px rgba(33, 28, 23, 0.16)',
                }}
              >
                {displayName.charAt(0).toUpperCase()}
              </Avatar>

              <Box sx={{ pb: 0.5 }}>
                <Typography variant="h2" component="h1">
                  {displayName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  @{profile.username}
                </Typography>
                {profile.title && (
                  <Typography
                    variant="subtitle2"
                    color="primary"
                    sx={{ mt: 0.5 }}
                  >
                    {profile.title}
                  </Typography>
                )}
              </Box>
            </Stack>

            <Box sx={{ pb: { xs: 0, sm: 0.5 } }}>
              {isOwnProfile ? (
                <Button variant="outlined" component={Link} to="/profile/edit">
                  Edit Profile
                </Button>
              ) : currentUser ? (
                <Button
                  variant={isFollowing ? 'outlined' : 'contained'}
                  onClick={handleFollowToggle}
                  disabled={followBusy}
                >
                  {followBusy
                    ? 'Please wait...'
                    : isFollowing
                      ? 'Unfollow'
                      : 'Follow'}
                </Button>
              ) : (
                <Button variant="outlined" component={Link} to="/login">
                  Log in to follow
                </Button>
              )}
            </Box>
          </Stack>

          {actionError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {actionError}
            </Alert>
          )}

          {profile.bio && (
            <Typography variant="body1" sx={{ mt: 2.5, maxWidth: 640 }}>
              {profile.bio}
            </Typography>
          )}

          <Stack direction="row" spacing={1} sx={{ mt: 2.5, gap: 1, flexWrap: 'wrap' }}>
            {profile.location && (
              <Chip label={`Location: ${profile.location}`} size="small" />
            )}
            {websiteHref && (
              <Chip
                icon={<ExternalLinkIcon />}
                label={profile.website}
                size="small"
                component="a"
                href={websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                clickable
              />
            )}
            <Chip
              label={`${profile.blogs?.length || 0} Blogs Published`}
              size="small"
              color="primary"
              variant="outlined"
            />
            <Chip
              label={`${followers.length} Followers`}
              size="small"
              clickable
              onClick={() => setDialog('followers')}
            />
            <Chip
              label={`${following.length} Following`}
              size="small"
              clickable
              onClick={() => setDialog('following')}
            />
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h5" component="h2" sx={{ mb: 1.5 }}>
            Published Blogs
          </Typography>
          <Divider />

          {!profile.blogs || profile.blogs.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 3 }}>
              No blogs published yet.
            </Typography>
          ) : (
            <Stack divider={<Divider />}>
              {profile.blogs.map((blog) => (
                <Box
                  key={blog.id}
                  component={Link}
                  to={`/blogs/${blog.id}`}
                  sx={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 2,
                    py: 1.75,
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'color 140ms ease',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {blog.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Author: {blog.author || displayName} · Likes:{' '}
                      {blog.likes ?? 0}
                    </Typography>
                  </Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ flexShrink: 0 }}
                  >
                    Read
                  </Typography>
                </Box>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>

      <FollowListDialog
        open={dialog === 'followers'}
        title={`Followers of ${displayName}`}
        users={followers}
        onClose={() => setDialog(null)}
      />
      <FollowListDialog
        open={dialog === 'following'}
        title={`${displayName} follows`}
        users={following}
        onClose={() => setDialog(null)}
      />
    </Box>
  )
}

export default UserProfile

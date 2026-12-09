import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import BrandMark from './BrandMark'
import { MenuIcon } from './icons'

const NavBar = ({ user, onLogout }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const location = useLocation()
  const [navAnchor, setNavAnchor] = useState(null)
  const [accountAnchor, setAccountAnchor] = useState(null)

  const links = user
    ? [
      { label: 'Blogs', to: '/' },
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Create New', to: '/create' },
    ]
    : [
      { label: 'Blogs', to: '/' },
      { label: 'Login', to: '/login' },
      { label: 'Register', to: '/register' },
    ]

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  const closeMenus = () => {
    setNavAnchor(null)
    setAccountAnchor(null)
  }

  const displayName = user?.name || user?.username || ''
  const initial = displayName ? displayName.charAt(0).toUpperCase() : '?'

  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ gap: 1.5 }}>
        <Stack
          direction="row"
          spacing={1.25}
          component={Link}
          to="/"
          sx={{ alignItems: 'center', textDecoration: 'none', color: 'inherit' }}
        >
          <BrandMark size={30} />
          <Typography
            variant="h5"
            component="span"
            sx={{
              fontFamily:
                'Georgia, "Iowan Old Style", "Palatino Linotype", serif',
              fontWeight: 600,
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            Blog List
          </Typography>
        </Stack>

        {!isMobile && (
          <Stack
            direction="row"
            spacing={0.5}
            sx={{ flexGrow: 1, ml: 2, alignSelf: 'stretch' }}
          >
            {links.map((link) => (
              <Button
                key={link.to}
                component={Link}
                to={link.to}
                sx={{
                  borderRadius: 0,
                  px: 1.75,
                  color: isActive(link.to)
                    ? '#FFF8F0'
                    : 'rgba(248, 241, 229, 0.68)',
                  borderBottom: '2px solid',
                  borderColor: isActive(link.to)
                    ? 'primary.light'
                    : 'transparent',
                  '&:hover': {
                    color: '#FFF8F0',
                    backgroundColor: 'rgba(255, 248, 240, 0.06)',
                  },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Stack>
        )}

        {isMobile && <Box sx={{ flexGrow: 1 }} />}

        {user && !isMobile && (
          <>
            <Button
              onClick={(event) => setAccountAnchor(event.currentTarget)}
              sx={{
                color: '#FFF8F0',
                gap: 1,
                pl: 0.75,
                pr: 1.5,
                borderRadius: 999,
                '&:hover': { backgroundColor: 'rgba(255, 248, 240, 0.08)' },
              }}
            >
              <Avatar
                sx={{
                  width: 30,
                  height: 30,
                  fontSize: 13,
                  bgcolor: 'primary.main',
                  color: '#FFF8F0',
                }}
              >
                {initial}
              </Avatar>
              {displayName}
            </Button>

            <Menu
              anchorEl={accountAnchor}
              open={Boolean(accountAnchor)}
              onClose={closeMenus}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              {user.id && (
                <MenuItem
                  component={Link}
                  to={`/users/${user.id}`}
                  onClick={closeMenus}
                >
                  My Profile
                </MenuItem>
              )}
              <MenuItem component={Link} to="/dashboard" onClick={closeMenus}>
                Dashboard
              </MenuItem>
              <MenuItem component={Link} to="/create" onClick={closeMenus}>
                Create New
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={() => {
                  closeMenus()
                  onLogout()
                }}
              >
                Sign out
              </MenuItem>
            </Menu>
          </>
        )}

        {isMobile && (
          <>
            <IconButton
              color="inherit"
              aria-label="Open menu"
              onClick={(event) => setNavAnchor(event.currentTarget)}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={navAnchor}
              open={Boolean(navAnchor)}
              onClose={closeMenus}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              {links.map((link) => (
                <MenuItem
                  key={link.to}
                  component={Link}
                  to={link.to}
                  onClick={closeMenus}
                >
                  {link.label}
                </MenuItem>
              ))}
              {user && (
                <Divider>
                  <Typography variant="caption" color="text.secondary">
                    {displayName}
                  </Typography>
                </Divider>
              )}
              {user && user.id && (
                <MenuItem
                  component={Link}
                  to={`/users/${user.id}`}
                  onClick={closeMenus}
                >
                  My Profile
                </MenuItem>
              )}
              {user && (
                <MenuItem
                  onClick={() => {
                    closeMenus()
                    onLogout()
                  }}
                >
                  Sign out
                </MenuItem>
              )}
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default NavBar

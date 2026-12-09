import { createTheme } from '@mui/material/styles'

const serif =
  'Georgia, "Iowan Old Style", "Palatino Linotype", "Times New Roman", serif'

const ink = '#211C17'
const parchment = '#F5EFE4'
const paper = '#FFFCF6'
const ember = '#A63F24'
const moss = '#315E4B'
const line = '#E3D8C8'
const muted = '#6B6054'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: ember,
      dark: '#84301A',
      light: '#C45F40',
      contrastText: '#FFF8F0',
    },
    secondary: {
      main: moss,
      dark: '#244738',
      light: '#4E7C67',
      contrastText: '#FFF8F0',
    },
    background: {
      default: parchment,
      paper,
    },
    text: {
      primary: ink,
      secondary: muted,
    },
    divider: line,
    success: { main: '#2F6B4F' },
    warning: { main: '#A8681C' },
    error: { main: '#A93226' },
    info: { main: '#2E5A78' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily: serif,
      fontSize: '2.5rem',
      fontWeight: 600,
      lineHeight: 1.12,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: serif,
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.18,
      letterSpacing: '-0.015em',
    },
    h3: {
      fontFamily: serif,
      fontSize: '1.55rem',
      fontWeight: 600,
      lineHeight: 1.25,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontFamily: serif,
      fontSize: '1.3rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h5: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.35,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    body2: { fontSize: '0.9375rem', lineHeight: 1.65 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
    caption: { fontSize: '0.8125rem', letterSpacing: '0.01em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: ink,
          color: '#F8F1E5',
          boxShadow: 'none',
          borderBottom: '1px solid rgba(248, 241, 229, 0.12)',
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 68,
          maxWidth: 1180,
          width: '100%',
          margin: '0 auto',
          paddingLeft: 24,
          paddingRight: 24,
          '@media (max-width:600px)': {
            minHeight: 60,
            paddingLeft: 16,
            paddingRight: 16,
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 9, paddingInline: 18, paddingBlock: 8 },
        sizeSmall: { paddingInline: 12, paddingBlock: 5 },
        contained: { boxShadow: 'none' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${line}`,
          boxShadow: 'none',
          backgroundImage: 'none',
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: 24,
          '&:last-child': { paddingBottom: 24 },
          '@media (max-width:600px)': {
            padding: 18,
            '&:last-child': { paddingBottom: 18 },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: paper,
          borderRadius: 10,
          '& fieldset': { borderColor: line },
          '&:hover fieldset': { borderColor: muted },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 10, alignItems: 'center' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          border: `1px solid ${line}`,
          boxShadow: '0 24px 64px rgba(33, 28, 23, 0.24)',
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          border: `1px solid ${line}`,
          boxShadow: '0 18px 40px rgba(33, 28, 23, 0.16)',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: { borderRadius: 8, margin: '2px 8px' },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: '#E9DECD',
          color: ink,
          fontWeight: 600,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: line },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: { backgroundColor: 'rgba(33, 28, 23, 0.07)' },
      },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
    },
  },
})

export default theme

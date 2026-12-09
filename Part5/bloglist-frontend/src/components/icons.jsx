const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const SearchIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <circle cx="11" cy="11" r="7" />
    <path d="m16.5 16.5 4 4" />
  </svg>
)

export const CloseIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const MenuIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const HeartIcon = ({ size = 18, filled = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 20.2 4.9 13a4.6 4.6 0 0 1 6.5-6.5l.6.6.6-.6A4.6 4.6 0 0 1 19.1 13Z" />
  </svg>
)

export const PenIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="m4 20 1.2-4.2L16.3 4.7a2.1 2.1 0 0 1 3 3L8.2 18.8 4 20Z" />
    <path d="m14.5 6.5 3 3" />
  </svg>
)

export const ArrowLeftIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
)

export const ExternalLinkIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...baseProps}>
    <path d="M14 5h5v5M19 5l-8 8" />
    <path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
  </svg>
)

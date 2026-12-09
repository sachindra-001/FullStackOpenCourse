const BrandMark = ({ size = 30 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <rect width="32" height="32" rx="9" fill="#A63F24" />
    <path
      d="M10.2 22.4 13.4 11.6a1 1 0 0 1 1.2-.7l6.9 2.3a1 1 0 0 1 .5 1.6l-7 7.2-5 1.3a.8.8 0 0 1-1-1Z"
      fill="#FFF8F0"
      opacity="0.95"
    />
    <path
      d="m13.8 21 6.9-6.9"
      stroke="#A63F24"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
)

export default BrandMark

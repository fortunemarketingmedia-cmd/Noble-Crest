export default function TowerMark({ size = 32, color = 'currentColor', className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke={color}
      strokeWidth="1"
      aria-hidden="true"
    >
      <path d="M24 4 L34 14 L34 44 L14 44 L14 14 Z" />
      <path d="M14 14 L24 4 L34 14" />
      <line x1="24" y1="4" x2="24" y2="44" />
      <line x1="18" y1="20" x2="18" y2="24" />
      <line x1="30" y1="20" x2="30" y2="24" />
      <line x1="18" y1="30" x2="18" y2="34" />
      <line x1="30" y1="30" x2="30" y2="34" />
      <line x1="10" y1="44" x2="38" y2="44" />
    </svg>
  )
}

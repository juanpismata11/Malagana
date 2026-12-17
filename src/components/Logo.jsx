// Redibujo vectorial del logo de Malagana: carita que guiña (un ojo en "x")
// y cuya sonrisa es una copa de martini con aceituna.
export default function Logo({ size = 44, face = 'var(--noche)', ink = 'var(--crema)', title = 'Malagana' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title}>
      <circle cx="50" cy="50" r="48" fill={face} />
      <g fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M33 34v10" />
        <path d="M58 35l9 9M67 35l-9 9" />
        <path d="M22 56q28 30 56 0" />
        <path d="M50 71v12M41 84h18" />
        <path d="M71 58l6-6" />
      </g>
      <circle cx="80" cy="49" r="4.5" fill="none" stroke={ink} strokeWidth="4" />
    </svg>
  )
}

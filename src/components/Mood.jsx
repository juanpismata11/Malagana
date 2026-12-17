import { motion } from 'framer-motion'

// Pilar 1 "De malagana a sonrisa": la carita que pasa de ☹ a ☺.
// Las dos bocas usan los mismos comandos SVG para que framer-motion las interpole.
const FROWN = 'M30 70 Q50 54 70 70'
const SMILE = 'M28 60 Q50 82 72 60'

export default function Mood({
  smile = false,
  size = 48,
  stroke = 'currentColor',
  fill = 'none',
  strokeWidth = 6,
  title,
  className,
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle cx="50" cy="50" r="44" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <motion.ellipse
        cx="37"
        cy="40"
        rx="4"
        fill={stroke}
        initial={false}
        animate={{ ry: smile ? 7 : 5 }}
        transition={{ duration: 0.3 }}
      />
      <motion.ellipse
        cx="63"
        cy="40"
        rx="4"
        fill={stroke}
        initial={false}
        animate={{ ry: smile ? 7 : 5 }}
        transition={{ duration: 0.3 }}
      />
      <motion.path
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={false}
        animate={{ d: smile ? SMILE : FROWN }}
        transition={{ type: 'spring', stiffness: 260, damping: 14 }}
      />
    </svg>
  )
}

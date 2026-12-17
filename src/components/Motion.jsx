import { motion } from 'framer-motion'

// Pilar 4 "Un lugar para aterrizar": todo cae y se asienta con un pequeño rebote.
// En teléfonos el aterrizaje es más corto y suave.
const chico = typeof window !== 'undefined' && window.matchMedia('(max-width: 600px)').matches

export const aterriza = {
  hidden: { opacity: 0, y: chico ? -12 : -28 },
  show: (delay) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 220,
      damping: chico ? 22 : 16,
      mass: 0.8,
      ...(delay ? { delay } : {}),
    },
  }),
}

export function Page({ children, className }) {
  return (
    <motion.main
      id="contenido"
      className={className}
      initial={{ opacity: 0, y: chico ? -10 : -24 }}
      animate={{ opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } }}
      exit={{ opacity: 0, y: 16, transition: { duration: 0.18, ease: 'easeIn' } }}
    >
      {children}
    </motion.main>
  )
}

export function Reveal({ children, as = 'div', delay = 0, className, ...rest }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      variants={aterriza}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      custom={delay}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function Stagger({ children, as = 'div', className, gap = 0.08, ...rest }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

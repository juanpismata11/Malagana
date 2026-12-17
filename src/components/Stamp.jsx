import { useId } from 'react'
import styles from './Stamp.module.css'

// El sello circular "MALAGANA ☺" que firma todos sus posts.
export default function Stamp({ text = 'Malagana · a place to land · ', size = 132, className = '' }) {
  const id = `arc${useId().replace(/:/g, '')}`
  return (
    <div className={`${styles.stamp} ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 120 120" className={styles.ring}>
        <defs>
          <path id={id} d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text className={styles.text}>
          <textPath href={`#${id}`} textLength="284" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 100 100" className={styles.face}>
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="6" />
        <ellipse cx="37" cy="40" rx="4" ry="7" fill="currentColor" />
        <ellipse cx="63" cy="40" rx="4" ry="7" fill="currentColor" />
        <path d="M28 58 Q50 80 72 58" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  )
}

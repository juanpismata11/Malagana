import styles from './Marquee.module.css'

const Smile = () => (
  <svg className={styles.sep} viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" />
    <ellipse cx="37" cy="40" rx="5" ry="8" fill="currentColor" />
    <ellipse cx="63" cy="40" rx="5" ry="8" fill="currentColor" />
    <path d="M28 58 Q50 80 72 58" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
  </svg>
)

export default function Marquee({ items, tone = 'rojo', reverse = false }) {
  const row = (
    <div className={styles.row}>
      {items.map((t, i) => (
        <span key={i} className={styles.item}>
          {t}
          <Smile />
        </span>
      ))}
    </div>
  )
  return (
    <div className={`${styles.marquee} ${styles[tone]} ${reverse ? styles.reverse : ''}`}>
      <p className="sr-only">{items.join(' · ')}</p>
      <div className={styles.track} aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  )
}

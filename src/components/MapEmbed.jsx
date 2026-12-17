import { useEffect, useState } from 'react'

// Escritorio: mapa de Google embebido.
// Celular: tarjeta de ubicación (dibujo de calles + pin) con botones para abrir
// Google Maps o Waze. En el celular la gente abre la app de mapas de todos modos,
// y así evitamos que el iframe de Google se dibuje mal.
const MOBILE = '(max-width: 767px)'

function useMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE).matches)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}

function queryFrom(src) {
  try {
    return new URL(src).searchParams.get('q') || ''
  } catch {
    return ''
  }
}

const calles = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240'>
    <rect width='240' height='240' fill='#efece5'/>
    <g fill='#e2ded4'><rect x='14' y='14' width='70' height='52' rx='4'/><rect x='104' y='14' width='54' height='52' rx='4'/><rect x='178' y='14' width='48' height='88' rx='4'/><rect x='14' y='86' width='70' height='60' rx='4'/><rect x='104' y='86' width='54' height='34' rx='4'/><rect x='14' y='166' width='42' height='60' rx='4'/><rect x='76' y='166' width='82' height='60' rx='4'/><rect x='178' y='122' width='48' height='104' rx='4'/></g>
    <rect x='104' y='138' width='54' height='10' fill='#cfe3c4'/>
    <path d='M-10 158 L250 120' stroke='#fff' stroke-width='12'/>
    <path d='M-10 158 L250 120' stroke='#f6d77a' stroke-width='4'/>
  </svg>`
)

function Pin() {
  return (
    <svg width="44" height="56" viewBox="0 0 44 56" aria-hidden="true" style={{ filter: 'drop-shadow(0 6px 6px rgba(0,0,0,.25))' }}>
      <path d="M22 2C11 2 3 10 3 21c0 14 19 33 19 33s19-19 19-33C41 10 33 2 22 2z" fill="#e0342e" stroke="#fff" strokeWidth="3" />
      <circle cx="22" cy="21" r="7" fill="#fff" />
    </svg>
  )
}

const btn = {
  flex: 1,
  minHeight: 46,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 999,
  font: 'inherit',
  fontWeight: 700,
  fontSize: 15,
  textDecoration: 'none',
  padding: '0 14px',
}

function LocationCard({ q, title, className, style }) {
  const gmaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  const waze = `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`
  return (
    <div
      className={className}
      role="group"
      aria-label={title || 'Ubicación'}
      style={{
        ...style,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        overflow: 'hidden',
        background: `#efece5 url("data:image/svg+xml,${calles}") center / 240px 240px repeat`,
        color: '#1b1b1b',
        filter: 'none',
      }}
    >
      <div style={{ position: 'absolute', left: '50%', top: '38%', transform: 'translate(-50%, -100%)' }}>
        <Pin />
      </div>
      <div style={{ position: 'relative', margin: 12, padding: 14, background: '#fff', borderRadius: 14, boxShadow: '0 8px 24px rgba(0,0,0,.14)' }}>
        <p style={{ margin: '0 0 10px', fontSize: 15, lineHeight: 1.35, fontWeight: 600, color: '#1b1b1b' }}>{q}</p>
        <div style={{ display: 'flex', gap: 8 }}>
          <a href={gmaps} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: '#1b1b1b', color: '#fff' }}>
            Abrir en Google Maps
          </a>
          <a href={waze} target="_blank" rel="noopener noreferrer" style={{ ...btn, flex: '0 0 auto', background: '#fff', color: '#1b1b1b', border: '2px solid #1b1b1b' }}>
            Waze
          </a>
        </div>
      </div>
    </div>
  )
}

export default function MapEmbed({ src, title, className, style, ...rest }) {
  const mobile = useMobile()
  const q = queryFrom(src)
  if (mobile && q) return <LocationCard q={q} title={title} className={className} style={style} />
  return <iframe title={title} src={src} className={className} style={style} {...rest} />
}

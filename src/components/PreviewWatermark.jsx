import { SHOW_PREVIEW } from '../config.js'

const ROWS = 14
const PER_ROW = 8

// Capa de marca de agua sobre todo el sitio. No bloquea clics, scroll ni selección.
// Cada PREVIEW lleva la firma del estudio debajo.
function Marca() {
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
      PREVIEW
      <span style={{ fontSize: '0.32em', letterSpacing: '0.28em', fontWeight: 700, marginTop: '0.4em' }}>JP Studio</span>
    </span>
  )
}

export default function PreviewWatermark() {
  if (!SHOW_PREVIEW) return null
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2147483000,
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '260vmax',
          transform: 'translate(-50%, -50%) rotate(-30deg)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3.5rem',
          fontFamily: 'Archivo, system-ui, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(48px, 6vw, 64px)',
          letterSpacing: '0.12em',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          color: 'rgba(150, 140, 140, 0.13)',
        }}
      >
        {Array.from({ length: ROWS }, (_, i) => (
          <span key={i} style={{ display: 'flex', gap: '1.2em', transform: `translateX(${i % 2 ? '-6%' : '6%'})` }}>
            {Array.from({ length: PER_ROW }, (_, j) => <Marca key={j} />)}
          </span>
        ))}
      </div>
    </div>
  )
}

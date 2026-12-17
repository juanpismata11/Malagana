import { Link } from 'react-router-dom'
import { Page } from '../components/Motion.jsx'
import Mood from '../components/Mood.jsx'
import useTitle from '../hooks/useTitle.js'

export default function NoEncontrado() {
  useTitle('Página no encontrada')
  return (
    <Page>
      <section
        className="wrap"
        style={{ paddingTop: 'calc(var(--header-h) + 4rem)', display: 'grid', gap: '1.5rem', justifyItems: 'start' }}
      >
        <span style={{ color: 'var(--smiley)' }}>
          <Mood size={110} />
        </span>
        <h1 style={{ fontSize: 'var(--t-2xl)' }}>
          Esta página
          <br />
          trae malagana.
        </h1>
        <p style={{ color: 'var(--humo)', maxWidth: '40ch' }}>
          No existe o se fue temprano a casa. Regresa al inicio, ahí sí hay ambiente.
        </p>
        <Link to="/" className="btn">
          Volver al inicio
        </Link>
      </section>
    </Page>
  )
}

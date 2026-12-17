import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Carta from './pages/Carta.jsx'
import Noches from './pages/Noches.jsx'
import Reservar from './pages/Reservar.jsx'
import Llegar from './pages/Llegar.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'

export default function App() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Inicio />} />
            <Route path="/carta" element={<Carta />} />
            <Route path="/noches" element={<Noches />} />
            <Route path="/reservar" element={<Reservar />} />
            <Route path="/llegar" element={<Llegar />} />
            <Route path="*" element={<NoEncontrado />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </MotionConfig>
  )
}

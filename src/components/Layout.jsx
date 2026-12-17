import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo.jsx'
import Mood from './Mood.jsx'
import { site, mapsLink } from '../data/site.js'
import PreviewWatermark from './PreviewWatermark.jsx'
import styles from './Layout.module.css'

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/carta', label: 'La carta' },
  { to: '/noches', label: 'Noches' },
  { to: '/llegar', label: 'Cómo llegar' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hover, setHover] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.brand} aria-label="Malagana, ir al inicio">
        <Logo size={40} face="var(--crema)" ink="var(--noche)" title="" />
        <span className={styles.wordmark}>Malagana!</span>
      </Link>

      <nav className={styles.nav} aria-label="Principal">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            {l.label}
          </NavLink>
        ))}
        <Link
          to="/reservar"
          className={`btn ${styles.navCta}`}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
        >
          <Mood smile={hover || pathname === '/reservar'} size={22} strokeWidth={9} />
          Aparta tu mesa
        </Link>
      </nav>

      <button
        className={styles.burger}
        aria-expanded={open}
        aria-controls="menu-movil"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
        <span className={styles.burgerLines} data-open={open} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            className={styles.sheet}
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)', transition: { duration: 0.5, ease: [0.25, 0.8, 0.25, 1] } }}
            exit={{ clipPath: 'circle(0% at 100% 0%)', transition: { duration: 0.3 } }}
          >
            <nav aria-label="Menú móvil" className={styles.sheetNav}>
              {[...links, { to: '/reservar', label: 'Aparta tu mesa' }].map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.12 + i * 0.06, type: 'spring', stiffness: 260, damping: 16 } }}
                >
                  <NavLink
                    to={l.to}
                    end={l.end}
                    className={({ isActive }) => `${styles.sheetLink} ${isActive ? styles.sheetActive : ''}`}
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <p className={styles.sheetFoot}>
              Mié · Vie · Sáb — 10:00 pm
              <br />
              {site.address.street}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

// El marco de sus posts: textos verticales a los costados.
function EdgeFrame() {
  return (
    <div className={styles.edge} aria-hidden="true">
      <span className={styles.edgeLeft}>House rules: have fun</span>
      <span className={styles.edgeRight}>No bad vibes allowed.</span>
    </div>
  )
}

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="ajedrez" />
      <div className={`wrap ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <p className={styles.footerBig}>
            Smile,
            <br />
            you’re at
            <br />
            <span>Malagana.</span>
          </p>
        </div>

        <div>
          <h2 className={styles.footerH}>Abrimos</h2>
          <ul className={styles.list}>
            {site.hours.map((h) => (
              <li key={h.day}>
                <span>{h.day}</span>
                <span>{h.open}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.footerH}>Aterriza en</h2>
          <address className={styles.address}>
            {site.address.street}
            <br />
            {site.address.colonia}
            <br />
            {site.address.city}
          </address>
          <a href={mapsLink} target="_blank" rel="noreferrer" className={styles.footerLink}>
            Abrir en Google Maps
          </a>
        </div>

        <div>
          <h2 className={styles.footerH}>Síguenos</h2>
          <a href={site.instagram} target="_blank" rel="noreferrer" className={styles.footerLink}>
            Instagram {site.instagramHandle}
          </a>
          <Link to="/reservar" className={styles.footerLink}>
            Aparta tu mesa
          </Link>
        </div>
      </div>
      <div className={`wrap ${styles.legal}`}>
        <p>Prohibida la venta de alcohol a menores de edad. Si tomas, no manejes: pide tu taxi, te acompañamos mientras llega.</p>
        <p>© {new Date().getFullYear()} Malagana · A place to land · León, Gto.</p>
      </div>
    </footer>
  )
}

function MobileCTA() {
  const { pathname } = useLocation()
  if (pathname === '/reservar') return null
  return (
    <div className={styles.mobileCta}>
      <Link to="/reservar" className="btn btn--amarillo">
        <Mood smile size={22} strokeWidth={9} />
        Aparta tu mesa
      </Link>
    </div>
  )
}

export default function Layout({ children }) {
  return (
    <>
      <a href="#contenido" className="skip">
        Saltar al contenido
      </a>
      <Header />
      <EdgeFrame />
      {children}
      <Footer />
      <MobileCTA />
      <PreviewWatermark />
    </>
  )
}

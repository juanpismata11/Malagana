import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Page, Reveal, Stagger, aterriza } from '../components/Motion.jsx'
import useTitle from '../hooks/useTitle.js'
import { menu } from '../data/menu.js'
import s from './Carta.module.css'

const fmt = (n) => `$${n.toLocaleString('es-MX')}`

export default function Carta() {
  useTitle('La carta')
  const [active, setActive] = useState(menu[0].id)
  const chipsRef = useRef(null)

  // Marca la categoría visible mientras haces scroll.
  useEffect(() => {
    const els = menu.map((c) => document.getElementById(c.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Mantiene visible el chip activo en móvil.
  useEffect(() => {
    const chip = chipsRef.current?.querySelector(`[data-id="${active}"]`)
    const bar = chipsRef.current
    if (chip && bar) {
      bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
    }
  }, [active])

  const go = (id) => (e) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    setActive(id)
    el.focus({ preventScroll: true })
  }

  return (
    <Page>
      <header className={`wrap ${s.head}`}>
        <div className={s.headText}>
          <p className="label">La carta</p>
          <h1 className={s.h1}>
            Lo que se
            <br />
            sirve en
            <br />
            <span>vaso rojo</span>
          </h1>
          <p className={s.lead}>
            Shots para brindar por nada, tragos con carita feliz, cubetas para la mesa y BunBoy para cuando la pista da
            hambre.
          </p>
        </div>
        <motion.figure
          className={s.headPhoto}
          initial={{ opacity: 0, y: -40, rotate: 5 }}
          animate={{ opacity: 1, y: 0, rotate: 2, transition: { type: 'spring', stiffness: 140, damping: 14, delay: 0.1 } }}
        >
          <img src={import.meta.env.BASE_URL + 'images/trago-smiley.jpg'} alt="Vaso alto con hielo y un smiley amarillo flotando" width="545" height="710" />
        </motion.figure>
      </header>

      <nav className={s.chipsBar} aria-label="Categorías de la carta">
        <div className={s.chips} ref={chipsRef}>
          {menu.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              data-id={c.id}
              onClick={go(c.id)}
              className={`${s.chip} ${active === c.id ? s.chipOn : ''}`}
              aria-current={active === c.id ? 'true' : undefined}
            >
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      <div className={`wrap ${s.body}`}>
        {menu.map((cat, ci) => (
          <section key={cat.id} id={cat.id} tabIndex={-1} className={s.cat} aria-labelledby={`${cat.id}-t`}>
            <Reveal className={s.catHead}>
              <span className={s.catN} aria-hidden="true">
                {String(ci + 1).padStart(2, '0')}
              </span>
              <h2 id={`${cat.id}-t`} className={s.catT}>
                {cat.name}
              </h2>
              <p className={`mano ${s.catNote}`}>{cat.note}</p>
            </Reveal>
            <Stagger as="ul" className={s.items} gap={0.05}>
              {cat.items.map((it) => (
                <motion.li key={it.name} variants={aterriza} className={s.item}>
                  <div className={s.itemTop}>
                    <h3 className={s.itemName}>{it.name}</h3>
                    <span className={s.dots} aria-hidden="true" />
                    <span className={s.price}>{fmt(it.price)}</span>
                  </div>
                  <p className={s.desc}>
                    {it.desc}
                    {it.tag && <span className={s.tag}>{it.tag}</span>}
                  </p>
                </motion.li>
              ))}
            </Stagger>
          </section>
        ))}

        <aside className={s.nota}>
          <p>
            Precios en pesos mexicanos, IVA incluido. Carta de muestra: los precios y la disponibilidad pueden cambiar.
            Pregunta por las promos de la noche.
          </p>
          <Link to="/reservar" className="btn">
            Aparta tu mesa
          </Link>
        </aside>
      </div>
    </Page>
  )
}

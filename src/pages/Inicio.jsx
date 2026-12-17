import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Page, Reveal, Stagger, aterriza } from '../components/Motion.jsx'
import Mood from '../components/Mood.jsx'
import Stamp from '../components/Stamp.jsx'
import Marquee from '../components/Marquee.jsx'
import useTitle from '../hooks/useTitle.js'
import { semana, cumple } from '../data/noches.js'
import { site } from '../data/site.js'
import s from './Inicio.module.css'

const reglas = [
  { n: '01', t: 'Llega como vengas.', d: 'Con malagana, con el cumpleañero o con el corazón roto. Aquí se aterriza; lo demás se queda en la puerta.' },
  { n: '02', t: 'No bad vibes allowed.', d: 'Ni dramas, ni caras largas. Si alguien en tu mesa no sonríe, la siguiente ronda va por él.' },
  { n: '03', t: 'La mesa es un vagón.', d: 'Literal: nuestras mesas son carritos Radio Flyer. Lo que pasa en el vagón, se queda en el vagón.' },
  { n: '04', t: 'Si es tu cumple, te buscamos.', d: `Se busca cumpleañero o cumpleañera. Recompensa: ${cumple.reward}. Aplican restricciones, obvio.` },
  { n: '05', t: 'El oso cuida.', d: 'Toma agua, pide tu taxi y regresa el miércoles. Nadie quiere que aprendas a “controlar el alcohol” a la mala.' },
]

const lugar = [
  { src: import.meta.env.BASE_URL + 'images/portal-smiley.jpg', alt: 'Portal redondo en una pared de zigzag con el neón de Malagana; adentro, un sillón rojo con cojines de smiley', cap: 'El portal. Del otro lado, el sillón con más fotos de León.', cls: 'g1' },
  { src: import.meta.env.BASE_URL + 'images/caballo-rojo.jpg', alt: 'Caballo de carrusel rojo sobre piso de ajedrez blanco y negro', cap: 'Él no baila, pero nunca se va temprano.', cls: 'g2' },
  { src: import.meta.env.BASE_URL + 'images/bola-disco.jpg', alt: 'Bola disco bajo luces moradas y una barra de luz roja', cap: 'La bola disco: patrimonio de la casa.', cls: 'g3' },
  { src: import.meta.env.BASE_URL + 'images/trago-smiley.jpg', alt: 'Vaso alto con hielo y un smiley amarillo flotando', cap: 'Smile Highball. Sí, el smiley va adentro.', cls: 'g4' },
  { src: import.meta.env.BASE_URL + 'images/burger-bunboy.jpg', alt: 'Hamburguesa con queso y papas sazonadas en charola roja junto a un vaso rojo', cap: 'BunBoy: porque bailar da hambre.', cls: 'g5' },
]

export default function Inicio() {
  useTitle(null)
  const [smile, setSmile] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setSmile(true), 1300)
    return () => clearTimeout(t)
  }, [])

  return (
    <Page>
      {/* ——— HERO ——— */}
      <section className={s.hero} aria-labelledby="hero-title">
        <div className={s.heroText}>
          <p className="label">Bar · Lomas del Campestre · León</p>
          <h1 id="hero-title" className={s.h1}>
            <span className={`mano ${s.h1Pre}`}>Llegas con</span>
            <span className={s.h1Mala}>Mala</span>
            <span className={s.h1Gana}>
              gana
              <span
                className={s.flip}
                aria-hidden="true"
                onClick={() => setSmile((v) => !v)}
              >
                <Mood smile={smile} size={120} strokeWidth={6} />
              </span>
            </span>
            <span className={`mano ${s.h1Post}`}>…y te vas sonriendo.</span>
          </h1>
          <div className={s.heroMeta}>
            <p>
              <strong>Mié · Vie · Sáb</strong>
              <br />
              desde las 10:00 pm
            </p>
            <p>
              <strong>{site.address.street}</strong>
              <br />
              {site.address.colonia}
            </p>
          </div>
          <div className={s.heroCtas}>
            <Link to="/reservar" className="btn">
              Aparta tu mesa
            </Link>
            <Link to="/carta" className="btn btn--ghost">
              Ver la carta
            </Link>
          </div>
        </div>

        <motion.figure
          className={s.heroPhoto}
          initial={{ opacity: 0, y: -60, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: -2.5, transition: { type: 'spring', stiffness: 120, damping: 13, delay: 0.15 } }}
        >
          <span className={s.tape} aria-hidden="true" />
          <img
            src={import.meta.env.BASE_URL + 'images/neon-malagana-bengalas.jpg'}
            alt="Una mesa celebra con bengalas bajo el neón rojo de Malagana"
            width="655"
            height="785"
            fetchpriority="high"
          />
          <figcaption className="mano">sábado, 1:14 am</figcaption>
          <Stamp size={130} className={s.heroStamp} />
        </motion.figure>
      </section>

      <Marquee
        items={['A place to land', 'No bad vibes allowed', 'House rules: have fun', 'Mié · Vie · Sáb 10 pm', 'Smile, you’re at Malagana']}
      />

      {/* ——— REGLAS DE LA CASA ——— */}
      <section className={`wrap ${s.reglas}`} aria-labelledby="reglas-title">
        <div className={s.reglasHead}>
          <Reveal as="h2" id="reglas-title" className={s.h2}>
            Reglas
            <br />
            de la casa
          </Reveal>
          <Reveal as="figure" className={s.reglasPhoto} delay={0.1}>
            <img
              src={import.meta.env.BASE_URL + 'images/mesa-radio-flyer.jpg'}
              alt="Mesa hecha con un carrito Radio Flyer rojo, con vasos rojos, una lámpara y un servilletero con el smiley de Malagana"
              loading="lazy"
              width="550"
              height="710"
            />
            <figcaption className="mano">regla 03, en evidencia</figcaption>
          </Reveal>
        </div>
        <Stagger as="ol" className={s.reglasList}>
          {reglas.map((r) => (
            <motion.li key={r.n} variants={aterriza} className={s.regla}>
              <span className={s.reglaN}>{r.n}</span>
              <div>
                <h3 className={s.reglaT}>{r.t}</h3>
                <p className={s.reglaD}>{r.d}</p>
              </div>
            </motion.li>
          ))}
        </Stagger>
      </section>

      {/* ——— NOCHES ——— */}
      <section className={s.noches} aria-labelledby="noches-title">
        <div className="ajedrez" />
        <div className={`wrap ${s.nochesInner}`}>
          <Reveal className={s.nochesHead}>
            <h2 id="noches-title" className={s.h2}>Tres noches a la semana</h2>
            <p>El resto de la semana descansamos (o eso decimos). Las puertas abren a las 10:00 pm.</p>
          </Reveal>
          <Stagger className={s.dias}>
            {semana.map((d) => (
              <motion.article key={d.id} variants={aterriza} className={s.dia}>
                <span className={s.diaLetra} aria-hidden="true">
                  {d.letter}
                </span>
                <div className={s.diaBody}>
                  <p className="label">{d.day} · 10:00 pm</p>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </div>
              </motion.article>
            ))}
          </Stagger>
          <Link to="/noches" className={s.textLink}>
            Ver qué se arma cada noche →
          </Link>
        </div>
        <div className="ajedrez" />
      </section>

      {/* ——— EL LUGAR ——— */}
      <section className={`wrap ${s.lugar}`} aria-labelledby="lugar-title">
        <Reveal className={s.lugarHead}>
          <h2 id="lugar-title" className={s.h2}>
            Un lugar
            <br />
            para aterrizar
          </h2>
          <p>
            Piso de ajedrez, pared en zigzag, neón rojo y un caballo de carrusel que nadie sabe cómo llegó. Lo armamos
            para que cualquier esquina te dé ganas de quedarte.
          </p>
        </Reveal>
        <div className={s.galeria}>
          {lugar.map((g, i) => (
            <Reveal as="figure" key={g.src} className={`${s.foto} ${s[g.cls]}`} delay={i * 0.05}>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <figcaption>{g.cap}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ——— WANTED ——— */}
      <section className={s.wanted} aria-labelledby="wanted-title">
        <div className={`wrap ${s.wantedInner}`}>
          <Reveal as="figure" className={s.wantedPoster}>
            <img
              src={import.meta.env.BASE_URL + 'images/wanted-birthday.jpg'}
              alt="Póster dibujado a mano: Wanted for Birthday Boy/Girl, un oso con gorro de fiesta. Reward: 150 shots"
              loading="lazy"
              width="506"
              height="857"
            />
          </Reveal>
          <Reveal className={s.wantedText} delay={0.1}>
            <p className={`mano ${s.wantedKicker}`}>Se busca:</p>
            <h2 id="wanted-title" className={s.wantedH}>
              Cumpleañero
              <br />o cumpleañera
            </h2>
            <p className={s.wantedReward}>
              Recompensa: <strong>{cumple.reward}</strong>
            </p>
            <p>
              Aparta tu mesa para tu cumple, trae a tu gente y deja que la bengala haga lo suyo. Nosotros ponemos los
              shots; tú pones la cara de “no sabía nada”.
            </p>
            <p className={s.small}>*Aplican restricciones. Pregúntanos al reservar.</p>
            <Link to="/reservar?motivo=cumple" className="btn">
              Reservar mi cumple
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ——— CIERRE ——— */}
      <section className={`wrap ${s.cierre}`} aria-labelledby="cierre-title">
        <div className={s.cierreText}>
          <Reveal>
            <h2 id="cierre-title" className={s.cierreH}>
              ¿Traes malagana?
              <span>Aquí se te quita.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className={s.cierreCtas}>
            <Link to="/reservar" className="btn btn--amarillo">
              Aparta tu mesa
            </Link>
            <Link to="/llegar" className="btn btn--ghost">
              Cómo llegar
            </Link>
          </Reveal>
        </div>
        <Reveal as="figure" className={s.emergencia} delay={0.15}>
          <img
            src={import.meta.env.BASE_URL + 'images/in-case-of-emergency.jpg'}
            alt="Caja roja de emergencia con la carita de Malagana adentro y la leyenda In case of emergency"
            loading="lazy"
            width="505"
            height="790"
          />
          <figcaption className="mano">Rompa el vidrio. Venga el sábado.</figcaption>
        </Reveal>
      </section>
    </Page>
  )
}

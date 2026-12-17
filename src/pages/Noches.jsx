import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Page, Reveal, Stagger, aterriza } from '../components/Motion.jsx'
import Marquee from '../components/Marquee.jsx'
import useTitle from '../hooks/useTitle.js'
import { semana, archivo, cumple } from '../data/noches.js'
import s from './Noches.module.css'

// EJEMPLO — confirmar con el negocio: el "guion" de una noche típica.
const guion = [
  { h: '10:00 pm', t: 'Abren las puertas', d: 'Llegan los puntuales. Agarran la mejor mesa-vagón.' },
  { h: '11:00 pm', t: 'Primera ronda', d: 'Vaso rojo en mano. La bola disco empieza a girar.' },
  { h: '12:30 am', t: 'Se prende la pista', d: 'El DJ sube y nadie se acuerda de por qué llegó con malagana.' },
  { h: '1:14 am', t: 'Bengalas', d: 'Alguien pidió botella. O alguien cumple años. O las dos.' },
  { h: 'Al final', t: 'Aterrizaje', d: 'Agua, taxi y a casa sonriendo. El miércoles repetimos.' },
]

export default function Noches() {
  useTitle('Noches')
  return (
    <Page>
      <header className={s.head}>
        <img className={s.headImg} src={import.meta.env.BASE_URL + 'images/bengalas-pista.jpg'} alt="" aria-hidden="true" />
        <div className={`wrap ${s.headInner}`}>
          <p className="label">Noches</p>
          <h1 className={s.h1}>
            Mié.
            <br />
            Vie.
            <br />
            Sáb.
          </h1>
          <p className={s.lead}>
            Tres noches para soltar la semana. Abrimos a las 10:00 pm y cerramos cuando la última sonrisa se va a casa.
          </p>
        </div>
      </header>

      <section className={`wrap ${s.semana}`} aria-label="Las noches de la semana">
        <Stagger className={s.tickets} gap={0.1}>
          {semana.map((d) => (
            <motion.div key={d.id} variants={aterriza} className={s.ticketWrap}>
              <article className={s.ticket}>
              <div className={s.ticketMain}>
                <p className={s.ticketDay}>{d.day}</p>
                <h2 className={s.ticketT}>{d.title}</h2>
                <p>{d.body}</p>
              </div>
              <div className={s.ticketStub}>
                <span className={s.stubHora}>10:00</span>
                <span className={s.stubPm}>pm</span>
                <span className={s.stubTag}>{d.tag}</span>
              </div>
              </article>
            </motion.div>
          ))}
        </Stagger>
      </section>

      <section className={`wrap ${s.guion}`} aria-labelledby="guion-t">
        <Reveal>
          <h2 id="guion-t" className={s.h2}>
            Cómo se arma
            <br />
            una noche
          </h2>
          <p className={`mano ${s.guionNote}`}>(más o menos, nunca sale igual)</p>
        </Reveal>
        <Stagger as="ol" className={s.timeline}>
          {guion.map((g) => (
            <motion.li key={g.h} variants={aterriza} className={s.paso}>
              <span className={s.pasoH}>{g.h}</span>
              <div>
                <h3 className={s.pasoT}>{g.t}</h3>
                <p>{g.d}</p>
              </div>
            </motion.li>
          ))}
        </Stagger>
      </section>

      <Marquee tone="amarillo" reverse items={['Lo que pasa en el vagón se queda en el vagón', 'Borracha pero buena muchacha', 'No bad vibes allowed']} />

      <section className={`wrap ${s.archivo}`} aria-labelledby="archivo-t">
        <Reveal className={s.archivoHead}>
          <p className="label">Archivo</p>
          <h2 id="archivo-t" className={s.h2}>
            Noches que
            <br />
            ya pasaron
          </h2>
          <p>Cuando hay fecha especial, se anuncia primero en Instagram. Aquí queda la evidencia.</p>
        </Reveal>

        {archivo.map((ev) => (
          <article key={ev.id} className={s.evento}>
            <Reveal as="figure" className={s.poster}>
              <img src={ev.img} alt={ev.alt} loading="lazy" width="502" height="900" />
            </Reveal>
            <Reveal className={s.eventoText} delay={0.1}>
              <p className={s.eventoFecha}>{ev.date}</p>
              <h3 className={s.eventoT}>{ev.title}</h3>
              <ul>
                {ev.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p className={s.small}>Con Tequila Herradura y Coca-Cola.</p>
            </Reveal>
          </article>
        ))}

        <div className={s.teasers}>
          <Reveal as="figure" className={s.teaser}>
            <img src={import.meta.env.BASE_URL + 'images/palma-roja.jpg'} alt="Sombra de una palma en negro sobre fondo rojo granulado" loading="lazy" />
          </Reveal>
          <Reveal as="figure" className={s.teaser} delay={0.08}>
            <img src={import.meta.env.BASE_URL + 'images/esqueleto-rojo.jpg'} alt="Radiografía de un esqueleto en negro sobre fondo rojo" loading="lazy" />
          </Reveal>
          <Reveal as="figure" className={s.teaser} delay={0.16}>
            <img src={import.meta.env.BASE_URL + 'images/glitch.jpg'} alt="Imagen distorsionada en blanco y negro con destellos de luz" loading="lazy" />
          </Reveal>
          <p className={`mano ${s.teaserCap}`}>Los teasers. Si ves rojo en tu feed, algo viene.</p>
        </div>
      </section>

      <section className={`wrap ${s.cumple}`} aria-labelledby="cumple-t">
        <div className={s.cumpleCard}>
          <div>
            <p className={`mano ${s.cumpleKick}`}>¿Cumples esta semana?</p>
            <h2 id="cumple-t" className={s.h2}>
              Recompensa:
              <br />
              <span>{cumple.reward}</span>
            </h2>
          </div>
          <div className={s.cumpleBody}>
            <ul>
              {cumple.conditions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <Link to="/reservar?motivo=cumple" className="btn btn--amarillo">
              Reservar mi cumple
            </Link>
          </div>
        </div>
      </section>
    </Page>
  )
}

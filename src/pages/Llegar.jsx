import { Link } from 'react-router-dom'
import { Page, Reveal } from '../components/Motion.jsx'
import Stamp from '../components/Stamp.jsx'
import useTitle from '../hooks/useTitle.js'
import { site, mapsEmbed, mapsLink, waLink } from '../data/site.js'
import s from './Llegar.module.css'
import MapEmbed from '../components/MapEmbed.jsx'

// EJEMPLO — confirmar con el negocio: tips de llegada, estacionamiento y dress code.
const tips = [
  { t: 'Estacionamiento', d: 'Hay lugar sobre el bulevar y en la zona. Mejor aún: ven en taxi y no te preocupes por regresar.' },
  { t: 'Dress code', d: 'Ven como quieras. Lo único obligatorio es la sonrisa (y tu identificación).' },
  { t: 'Llega temprano', d: 'Los sábados después de las 11:30 pm se arma fila. Si apartaste, pasas directo.' },
]

export default function Llegar() {
  useTitle('Cómo llegar')
  return (
    <Page>
      <section className={`wrap ${s.head}`}>
        <div>
          <p className="label">Cómo llegar</p>
          <h1 className={s.h1}>
            Aterriza
            <br />
            aquí<span>.</span>
          </h1>
        </div>
        <address className={s.address}>
          <span className={s.street}>{site.address.street}</span>
          <span>
            {site.address.colonia}, {site.address.city}
          </span>
        </address>
      </section>

      <section className={`wrap ${s.grid}`} aria-label="Mapa y horarios">
        <Reveal className={s.mapWrap}>
          <MapEmbed
            title="Mapa de Malagana en Blvd. Juan Alonso de Torres 2532, León"
            src={mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className={s.map}
          />
          <Stamp size={110} className={s.mapStamp} />
        </Reveal>

        <Reveal className={s.info} delay={0.1}>
          <div className={s.block}>
            <h2 className={s.h3}>Abrimos</h2>
            <ul className={s.hours}>
              {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d) => {
                const h = site.hours.find((x) => x.day === d)
                return (
                  <li key={d} className={h ? s.open : s.closed}>
                    <span>{d}</span>
                    <span>{h ? `${h.open} – ${h.close}` : 'Descansamos'}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className={s.block}>
            <h2 className={s.h3}>Escríbenos</h2>
            <div className={s.links}>
              <a href={waLink('Hola Malagana, tengo una pregunta')} target="_blank" rel="noreferrer" className="btn">
                WhatsApp
              </a>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn--ghost">
                {site.instagramHandle}
              </a>
              <a href={mapsLink} target="_blank" rel="noreferrer" className="btn btn--ghost">
                Abrir en Maps
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={`wrap ${s.tipsSec}`} aria-labelledby="tips-t">
        <h2 id="tips-t" className="sr-only">
          Antes de venir
        </h2>
        <div className={s.tips}>
          {tips.map((t, i) => (
            <Reveal key={t.t} className={s.tip} delay={i * 0.08}>
              <span className={s.tipN}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{t.t}</h3>
              <p>{t.d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal as="figure" className={s.portal}>
          <img
            src={import.meta.env.BASE_URL + 'images/caballo-rojo.jpg'}
            alt="Entrada de Malagana: caballo rojo de carrusel sobre piso de ajedrez y barra con luces rojas"
            loading="lazy"
          />
          <figcaption className="mano">Si ves al caballo rojo, ya llegaste.</figcaption>
        </Reveal>
      </section>

      <section className={`wrap ${s.cta}`}>
        <p className={s.ctaText}>¿Ya sabes cómo llegar? Ahora asegura dónde sentarte.</p>
        <Link to="/reservar" className="btn btn--amarillo">
          Aparta tu mesa
        </Link>
      </section>
    </Page>
  )
}

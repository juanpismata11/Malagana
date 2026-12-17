import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Page } from '../components/Motion.jsx'
import Mood from '../components/Mood.jsx'
import useTitle from '../hooks/useTitle.js'
import { site, waLink } from '../data/site.js'
import { cumple } from '../data/noches.js'
import s from './Reservar.module.css'

const motivos = [
  { id: 'porque-si', label: 'Porque sí' },
  { id: 'cumple', label: 'Mi cumple' },
  { id: 'celebracion', label: 'Celebramos algo' },
  { id: 'despecho', label: 'Despecho' },
  { id: 'malagana', label: 'Traigo malagana' },
]

// EJEMPLO — confirmar con el negocio: zonas reales del bar.
const zonas = [
  { id: 'vagon', label: 'Mesa-vagón', desc: 'Las Radio Flyer, en el corazón del bar.' },
  { id: 'portal', label: 'El portal', desc: 'El lounge del sillón rojo y los smileys.' },
  { id: 'pista', label: 'Junto a la pista', desc: 'Para los que vienen a bailar.' },
]

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

const hoyISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function validar(v) {
  const e = {}
  if (v.nombre.trim().length < 2) e.nombre = '¿A nombre de quién apartamos? Escribe tu nombre.'
  const tel = v.telefono.replace(/\D/g, '')
  if (tel.length !== 10) e.telefono = 'Tu WhatsApp debe tener 10 dígitos, sin lada internacional.'
  if (!v.fecha) {
    e.fecha = 'Elige una noche.'
  } else {
    const dia = new Date(`${v.fecha}T12:00:00`).getDay()
    if (v.fecha < hoyISO()) e.fecha = 'Esa noche ya pasó. Elige una que venga.'
    else if (!site.openDays.includes(dia))
      e.fecha = `Ese día es ${DIAS[dia]} y estamos cerrados. Abrimos miércoles, viernes y sábado.`
  }
  const p = Number(v.personas)
  if (!p || p < 2) e.personas = 'La mesa es mínimo para 2.'
  else if (p > 40) e.personas = 'Más de 40 ya es fiesta privada: escríbenos por WhatsApp.'
  if (!v.mayor) e.mayor = 'Necesitamos confirmar que todos en la mesa son mayores de 18.'
  return e
}

export default function Reservar() {
  useTitle('Aparta tu mesa')
  const [params] = useSearchParams()
  const [v, setV] = useState({
    nombre: '',
    telefono: '',
    fecha: '',
    personas: 4,
    zona: 'vagon',
    motivo: params.get('motivo') === 'cumple' ? 'cumple' : 'porque-si',
    comentarios: '',
    mayor: false,
  })
  const [errors, setErrors] = useState({})
  const [tocado, setTocado] = useState(false)
  const [enviado, setEnviado] = useState(null)
  const formRef = useRef(null)
  const okRef = useRef(null)

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setV((prev) => {
      const next = { ...prev, [k]: val }
      if (tocado) setErrors(validar(next))
      return next
    })
  }

  const cambiarPersonas = (d) =>
    setV((prev) => {
      const next = { ...prev, personas: Math.min(40, Math.max(2, Number(prev.personas || 0) + d)) }
      if (tocado) setErrors(validar(next))
      return next
    })

  const fechaBonita = useMemo(() => {
    if (!v.fecha) return ''
    return new Date(`${v.fecha}T12:00:00`).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })
  }, [v.fecha])

  const onSubmit = (e) => {
    e.preventDefault()
    setTocado(true)
    const errs = validar(v)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = formRef.current?.querySelector(`[name="${Object.keys(errs)[0]}"]`)
      first?.focus()
      return
    }
    const folio = `MLG-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    setEnviado({ ...v, folio, fechaBonita })
  }

  useEffect(() => {
    if (enviado) {
      window.scrollTo({ top: 0 })
      okRef.current?.focus()
    }
  }, [enviado])

  const err = (k) =>
    errors[k] ? (
      <p className={s.error} id={`${k}-err`} role="alert">
        {errors[k]}
      </p>
    ) : null

  const aria = (k) => ({ 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <Page>
      <AnimatePresence mode="wait">
        {enviado ? (
          <motion.section
            key="ok"
            className={`wrap ${s.ok}`}
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0, transition: { type: 'spring', stiffness: 180, damping: 14 } }}
          >
            <OkFace />
            <h1 className={s.okH} tabIndex={-1} ref={okRef}>
              Ya tienes dónde
              <br />
              <span>aterrizar.</span>
            </h1>
            <p className={s.okLead}>
              {enviado.nombre.split(' ')[0]}, tu mesa quedó pre-apartada. Te escribimos por WhatsApp para confirmarla.
            </p>

            <div className={s.boleto}>
              <div className={s.boletoMain}>
                <p className="label">Boleto de aterrizaje</p>
                <dl>
                  <div>
                    <dt>Noche</dt>
                    <dd>{enviado.fechaBonita}</dd>
                  </div>
                  <div>
                    <dt>Personas</dt>
                    <dd>{enviado.personas}</dd>
                  </div>
                  <div>
                    <dt>Zona</dt>
                    <dd>{zonas.find((z) => z.id === enviado.zona)?.label}</dd>
                  </div>
                  <div>
                    <dt>Motivo</dt>
                    <dd>{motivos.find((m) => m.id === enviado.motivo)?.label}</dd>
                  </div>
                </dl>
              </div>
              <div className={s.boletoStub}>
                <span>Folio</span>
                <strong>{enviado.folio}</strong>
              </div>
            </div>

            {enviado.motivo === 'cumple' && (
              <p className={`mano ${s.okCumple}`}>Te tenemos fichado: wanted for birthday. Los {cumple.reward} te esperan.</p>
            )}

            <div className={s.okCtas}>
              <a
                className="btn btn--amarillo"
                href={waLink(
                  `Hola Malagana, soy ${enviado.nombre}. Pre-aparté mesa para ${enviado.personas} el ${enviado.fechaBonita} (folio ${enviado.folio}).`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                Confirmar por WhatsApp
              </a>
              <Link to="/llegar" className="btn btn--ghost">
                Cómo llegar
              </Link>
            </div>
            <p className={s.okFine}>Tolerancia de 30 minutos. Si no llegas, la mesa aterriza en otras manos.</p>
          </motion.section>
        ) : (
          <motion.div key="form" exit={{ opacity: 0, y: 20, transition: { duration: 0.2 } }} className={`wrap ${s.layout}`}>
            <header className={s.head}>
              <p className="label">Reservaciones</p>
              <h1 className={s.h1}>
                Aparta
                <br />
                tu mesa
              </h1>
              <p className={s.lead}>
                Miércoles, viernes y sábado desde las 10:00 pm. Los sábados se llena: mejor aparta antes de que el oso te
                deje parado.
              </p>
              <figure className={s.oso}>
                <img
                  src={import.meta.env.BASE_URL + 'images/oso-mascota.jpg'}
                  alt="La botarga del oso de Malagana con un vaso rojo en la cabeza, frente a la barra roja"
                  width="507"
                  height="540"
                />
                <figcaption className="mano">El oso ya te está guardando lugar.</figcaption>
              </figure>
            </header>

            <form ref={formRef} className={s.form} onSubmit={onSubmit} noValidate>
              <fieldset className={s.fs}>
                <legend className={s.legend}>
                  <span>01</span> ¿Quién llega?
                </legend>
                <div className={s.field}>
                  <label htmlFor="nombre">Nombre</label>
                  <input id="nombre" name="nombre" autoComplete="name" value={v.nombre} onChange={set('nombre')} placeholder="Como te dicen tus amigos" {...aria('nombre')} />
                  {err('nombre')}
                </div>
                <div className={s.field}>
                  <label htmlFor="telefono">WhatsApp</label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={v.telefono}
                    onChange={set('telefono')}
                    placeholder="477 123 4567"
                    {...aria('telefono')}
                  />
                  {err('telefono')}
                </div>
              </fieldset>

              <fieldset className={s.fs}>
                <legend className={s.legend}>
                  <span>02</span> ¿Qué noche y cuántos?
                </legend>
                <div className={s.row}>
                  <div className={s.field}>
                    <label htmlFor="fecha">Noche</label>
                    <input id="fecha" name="fecha" type="date" min={hoyISO()} value={v.fecha} onChange={set('fecha')} {...aria('fecha')} />
                    {v.fecha && !errors.fecha && <p className={s.hint}>{fechaBonita}, 10:00 pm.</p>}
                    {err('fecha')}
                  </div>
                  <div className={s.field}>
                    <label htmlFor="personas">Personas</label>
                    <div className={s.stepper}>
                      <button type="button" onClick={() => cambiarPersonas(-1)} aria-label="Una persona menos">
                        −
                      </button>
                      <input id="personas" name="personas" type="number" min="2" max="40" inputMode="numeric" value={v.personas} onChange={set('personas')} {...aria('personas')} />
                      <button type="button" onClick={() => cambiarPersonas(1)} aria-label="Una persona más">
                        +
                      </button>
                    </div>
                    {err('personas')}
                  </div>
                </div>
              </fieldset>

              <fieldset className={s.fs}>
                <legend className={s.legend}>
                  <span>03</span> ¿Dónde te late?
                </legend>
                <div className={s.zonas}>
                  {zonas.map((z) => (
                    <label key={z.id} className={`${s.zona} ${v.zona === z.id ? s.zonaOn : ''}`}>
                      <input type="radio" name="zona" value={z.id} checked={v.zona === z.id} onChange={set('zona')} />
                      <strong>{z.label}</strong>
                      <span>{z.desc}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className={s.fs}>
                <legend className={s.legend}>
                  <span>04</span> ¿Y el motivo?
                </legend>
                <div className={s.chips}>
                  {motivos.map((m) => (
                    <label key={m.id} className={`${s.chip} ${v.motivo === m.id ? s.chipOn : ''}`}>
                      <input type="radio" name="motivo" value={m.id} checked={v.motivo === m.id} onChange={set('motivo')} />
                      {m.label}
                    </label>
                  ))}
                </div>
                <AnimatePresence>
                  {v.motivo === 'cumple' && (
                    <motion.div
                      className={s.wanted}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <div className={s.wantedInner}>
                        <p className="mano">Wanted for birthday — Recompensa: {cumple.reward}</p>
                        <ul>
                          {cumple.conditions.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                  {v.motivo === 'malagana' && (
                    <motion.p
                      className={`mano ${s.malagana}`}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      Llegaste al lugar correcto. Aquí se te quita.
                    </motion.p>
                  )}
                </AnimatePresence>
                <div className={s.field}>
                  <label htmlFor="comentarios">
                    Algo más <span className={s.opt}>(opcional)</span>
                  </label>
                  <textarea
                    id="comentarios"
                    name="comentarios"
                    rows="3"
                    value={v.comentarios}
                    onChange={set('comentarios')}
                    placeholder="¿Botella con bengala? ¿Sorpresa para alguien? Cuéntanos."
                  />
                </div>
              </fieldset>

              <div className={s.field}>
                <label className={s.check}>
                  <input type="checkbox" name="mayor" checked={v.mayor} onChange={set('mayor')} {...aria('mayor')} />
                  <span>Todos en la mesa somos mayores de 18 y traemos identificación.</span>
                </label>
                {err('mayor')}
              </div>

              <button type="submit" className={`btn ${s.submit}`}>
                <Mood smile size={24} strokeWidth={9} />
                Apartar mesa
              </button>
              <p className={s.fine}>Es una pre-reserva: te confirmamos por WhatsApp. No cobramos nada por apartar.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}

function OkFace() {
  const [smile, setSmile] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setSmile(true), 450)
    return () => clearTimeout(t)
  }, [])
  return (
    <motion.div
      className={s.okFace}
      initial={{ y: -120, rotate: -30 }}
      animate={{ y: 0, rotate: 0, transition: { type: 'spring', stiffness: 200, damping: 10 } }}
      aria-hidden="true"
    >
      <Mood smile={smile} size={140} fill="var(--smiley)" stroke="var(--tinta)" strokeWidth={5} />
    </motion.div>
  )
}

import { useEffect, useRef } from 'react'
import './Plantineras.css'

const STEPS = [
  {
    n: '01',
    title: 'Sembramos con criterio',
    desc: 'Sustratos vivos, semillas locales, calendario adaptado al territorio. La plantinera empieza por elegir bien.',
  },
  {
    n: '02',
    title: 'Sensamos el invernadero',
    desc: 'Nodos abiertos miden temperatura, humedad y suelo cada pocos segundos. Los datos llegan al celular en vivo.',
  },
  {
    n: '03',
    title: 'Decidimos juntxs',
    desc: 'Quien produce ve patrones reales y ajusta riego, ventilación y siembras. Lxs técnicxs acompañan el proceso.',
  },
  {
    n: '04',
    title: 'Automatizamos lo justo',
    desc: 'Sin cuidados sustituidos: el sistema actúa sólo donde el tiempo no alcanza, y siempre puede apagarse.',
  },
]

const STATS = [
  { k: 'En vivo', v: 'Datos cada 30s', label: 'Lectura continua de sensores' },
  { k: 'Hardware', v: 'ESP32 + LoRa', label: 'Abierto, replicable, reparable' },
  { k: 'Software', v: '100% libre', label: 'Sin dependencias propietarias' },
]

const FACES = [
  '/assets/IMG_8551.jpg',
  '/assets/IMG_8636.jpg',
  '/assets/IMG_8649.jpg',
  '/assets/IMG_8488.jpg',
  '/assets/IMG_8481.jpg',
  '/assets/IMG_8502.jpg',
]

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      })
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 })
    root.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

const Plantineras: React.FC = () => {
  const ref = useReveal()
  return (
    <div className="plant" ref={ref}>

      {/* ====== HERO LUMINOSO ====== */}
      <section className="plant-hero">
        <div className="plant-hero__aurora" aria-hidden="true">
          <span /><span /><span />
        </div>

        <div className="container plant-hero__inner">
          <div className="plant-hero__copy reveal">
            <span className="eyebrow plant-eyebrow">Plantineras · LibreAgro</span>
            <h1>
              Donde la semilla
              <br />
              <em>se vuelve futuro.</em>
            </h1>
            <p>
              Las plantineras son el corazón de la agroecología: el lugar donde unas hojitas
              tiernas deciden la próxima cosecha. Las acompañamos con tecnología abierta para
              que cada productor o cooperativa pueda <strong>cuidar mejor con menos</strong>.
            </p>
            <div className="plant-hero__actions">
              <a className="btn plant-btn-sun" href="#como">Cómo funciona</a>
              <a className="btn plant-btn-ghost" href="mailto:info@altermundi.net">Quiero implementarla</a>
            </div>
          </div>

          <div className="plant-hero__pic reveal">
            <div className="plant-hero__sun" aria-hidden="true" />
            <div className="plant-hero__leaf" aria-hidden="true">
              <svg viewBox="0 0 80 100" fill="none">
                <path d="M40 5 C 18 22, 12 50, 22 78 C 30 95, 40 96, 40 96 C 40 96, 50 95, 58 78 C 68 50, 62 22, 40 5 Z" fill="currentColor"/>
                <path d="M40 18 C 38 35, 38 55, 40 90 M 40 30 C 46 35, 52 38, 56 44 M 40 30 C 34 35, 28 38, 24 44" stroke="#FFFCF5" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
            <figure>
              <img src="/assets/IMG_8636.jpg" alt="Brote en plantinera" />
            </figure>
          </div>
        </div>

        <div className="plant-hero__strip">
          {STATS.map((s) => (
            <div key={s.k} className="plant-stat">
              <span className="plant-stat__k">{s.k}</span>
              <span className="plant-stat__v">{s.v}</span>
              <span className="plant-stat__l">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ====== QUÉ SON ====== */}
      <section className="plant-what">
        <div className="container plant-what__inner">
          <div className="plant-what__copy reveal">
            <span className="eyebrow plant-eyebrow">Qué son</span>
            <h2>
              Un cuello de botella estratégico,
              <br />
              <span className="plant-hl">y un punto donde todo cambia.</span>
            </h2>
            <p>
              Si una plantinera produce plantines sanos, una región puede sembrar diversidad.
              Si falla, fallan diez productorxs a la vez. Por eso es uno de los puntos más
              estratégicos para aplicar tecnología libre: pequeñas mejoras en el invernadero
              se multiplican kilómetros más allá.
            </p>
            <ul className="plant-bullets">
              <li><span>🌱</span><div><strong>Plantines sanos a tiempo.</strong> Calidad de luz, temperatura y humedad cuidadas.</div></li>
              <li><span>💧</span><div><strong>Menos agua y energía.</strong> Riego en función del dato, no de la inercia.</div></li>
              <li><span>🤝</span><div><strong>Saber compartido.</strong> Cada plantinera enseña a la próxima.</div></li>
            </ul>
          </div>

          <div className="plant-what__grid reveal">
            <figure className="plant-tile plant-tile--tall">
              <img src="/assets/IMG_8488.jpg" alt="Invernadero abierto" />
            </figure>
            <figure className="plant-tile">
              <img src="/assets/IMG_8649.jpg" alt="Bandejas de plantines" />
            </figure>
            <figure className="plant-tile">
              <img src="/assets/IMG_8551.jpg" alt="Sensores en plantinera" />
            </figure>
          </div>
        </div>
      </section>

      {/* ====== CÓMO FUNCIONA ====== */}
      <section className="plant-how" id="como">
        <div className="container">
          <div className="plant-how__head reveal">
            <span className="eyebrow plant-eyebrow">Cómo funciona</span>
            <h2>De la semilla al dato, del dato al cuidado.</h2>
          </div>

          <div className="plant-how__grid">
            {STEPS.map((s, i) => (
              <article key={s.n} className="plant-step reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="plant-step__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====== EN VIVO ====== */}
      <section className="plant-live reveal">
        <div className="container plant-live__inner">
          <div className="plant-live__copy">
            <span className="eyebrow plant-eyebrow">En vivo · Las Tapias, Traslasierra</span>
            <h2>Hoy estamos midiendo aquí.</h2>
            <p>
              Instalamos el primer sistema de monitoreo en una plantinera de Las Tapias.
              Funciona, lee, registra. Lo siguiente es que esos datos disparen acciones automáticas:
              <em> baja humedad → riega · sube temperatura → ventila</em>.
            </p>
            <p className="plant-live__quote">
              "No venimos a reemplazar la mano del agricultor: venimos a darle ojos
              donde el tiempo no alcanza."
            </p>
          </div>

          <div className="plant-live__panel">
            <div className="plant-live__panel-head">
              <span className="led" /> <span>plantinera-las-tapias · live</span>
            </div>
            <div className="plant-live__metric"><span>Temperatura</span><strong>24,8 °C</strong></div>
            <div className="plant-live__metric"><span>Humedad ambiente</span><strong>62 %</strong></div>
            <div className="plant-live__metric"><span>Humedad de suelo</span><strong>41 %</strong></div>
            <div className="plant-live__metric"><span>Luz</span><strong>78 %</strong></div>
            <div className="plant-live__metric plant-live__metric--last"><span>Última lectura</span><strong>hace 28 s</strong></div>
          </div>
        </div>
      </section>

      {/* ====== GALERÍA ====== */}
      <section className="plant-gallery">
        <div className="container">
          <div className="plant-gallery__head reveal">
            <span className="eyebrow plant-eyebrow">Galería</span>
            <h2>Imágenes del invernadero, las manos y los plantines.</h2>
          </div>
          <div className="plant-gallery__grid">
            {FACES.map((src, i) => (
              <figure key={src} className={`plant-gallery__tile reveal plant-gallery__tile--${i % 6}`} style={{ transitionDelay: `${i * 60}ms` }}>
                <img src={src} alt="" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ====== INVITACIÓN ====== */}
      <section className="plant-cta">
        <div className="container plant-cta__inner reveal">
          <div className="plant-cta__pill">
            <span className="led" /> Red abierta
          </div>
          <h2>
            ¿Tenés una plantinera, una cooperativa o ganas de armar una?
            <br />
            <span className="plant-hl">Conversemos.</span>
          </h2>
          <p>
            Acompañamos diseño, instalación, formación y mantenimiento. La tecnología es libre,
            la red también.
          </p>
          <div className="plant-cta__actions">
            <a className="btn plant-btn-sun" href="mailto:info@altermundi.net">Sumarme a la red</a>
            <a className="btn plant-btn-ghost" href="/libreincu/">Ver también LibreIncu →</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Plantineras

import { useEffect, useRef } from 'react'
import './Home.css'
import LibreAgroMark from '../components/LibreAgroMark'

const TEAM = [
  { name: 'Fabricio Puzio', role: 'Coordinación y dirección técnica', photo: '/assets/fabrizio.jpg' },
  { name: 'Pablo Bustos',   role: 'Hardware · sensores · nodos IoT',  photo: '/assets/pablo.png' },
  { name: 'Javier Jorge',   role: 'Software · backend · automatización', photo: '/assets/javier.png' },
  { name: 'Martín',         role: 'Diseñador industrial',              photo: '/assets/martin.png' },
]

const STATS = [
  { v: '18',  k: 'organizaciones', s: 'de agricultura familiar acompañadas en Córdoba.' },
  { v: '10',  k: 'plantineras',    s: 'hortícolas planificadas para el ecosistema productivo.' },
  { v: '8',   k: 'unidades',       s: 'avícolas mejoradas con tecnología LibreIncu.' },
  { v: '100%', k: 'libre',         s: 'software, hardware y conocimiento abiertos.' },
]

const PARTNERS = [
  { tag: 'Origen',     title: 'AlterMundi',                            desc: 'Red de tecnologías libres para la autonomía comunitaria. Sostenemos LibreAgro desde su área de Monitoreo y Control.' },
  { tag: 'Territorio', title: 'CTO · Comunidad, Trabajo y Organización', desc: 'Trabajo conjunto con organizaciones campesinas e indígenas del norte de Córdoba.' },
  { tag: 'Producción', title: 'Agricultura Familiar Campesina e Indígena', desc: 'Cooperativas, plantineras y unidades avícolas que prueban, corrigen y expanden las soluciones.' },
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

const Home: React.FC = () => {
  const ref = useReveal()
  return (
    <div className="home" ref={ref}>

      {/* ============== HERO ============== */}
      <section className="home-hero">
        <div className="container home-hero__inner">
          <div className="home-hero__copy reveal">
            <span className="eyebrow">Agroecología viva · Córdoba, Argentina</span>
            <p className="home-hero__lead">
              LibreAgro es un ecosistema de tecnologías abiertas para producción agroecológica.
              Trabajamos junto a comunidades de agricultura familiar de Córdoba: monitoreo
              ambiental, plantineras, automatización, e incubación avícola libre.
            </p>
            <div className="home-hero__actions">
              <a href="#manifiesto" className="btn btn-primary">Conocé nuestro trabajo</a>
              <a href="mailto:info@altermundi.net" className="btn btn-ghost">
                Contactanos · info@altermundi.net
              </a>
            </div>
            <div className="home-hero__chips">
              <span><span className="led" /> Funcionando hoy en Las Tapias, Traslasierra</span>
            </div>
          </div>

          <div className="home-hero__visual reveal">
            <LibreAgroMark />
          </div>
        </div>
      </section>

      {/* ============== MANIFIESTO EDITORIAL ============== */}
      <section className="home-manifesto" id="manifiesto">
        <div className="container">
          <div className="home-manifesto__inner reveal">
            <h2 className="home-manifesto__title">
              La tecnología libre tiene el poder
              <br/>
              <span className="hl-ochre">de transformar los sistemas alimentarios.</span>
            </h2>
            <p className="home-manifesto__lead">
              No diseñamos para el campo: <strong>diseñamos con quienes lo trabajan</strong>.
              LibreAgro nace del encuentro entre AlterMundi, la Comunidad, Trabajo y Organización
              y experiencias de Agricultura Familiar Campesina e Indígena. Lo que hacemos se
              discute en talleres, se prueba en invernaderos reales, y se sostiene en redes
              de productorxs, técnicxs y cooperativas.
            </p>
          </div>
        </div>
      </section>

      {/* ============== STATS BLOCK ============== */}
      <section className="home-stats">
        <div className="container">
          <div className="home-stats__grid">
            {STATS.map((s, i) => (
              <article key={s.k} className="home-stats__cell reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="home-stats__num">{s.v}</span>
                <span className="home-stats__k">{s.k}</span>
                <p>{s.s}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============== COMUNIDADES ============== */}
      <section className="home-communities" id="comunidades">
        <div className="container home-communities__inner">
          <div className="home-communities__media reveal">
            <figure className="home-communities__pic home-communities__pic--big">
              <img src="/assets/IMG_8488.jpg" alt="Trabajo con comunidades" loading="lazy" />
              <figcaption>Encuentro territorial · Traslasierra</figcaption>
            </figure>
            <div className="home-communities__row">
              <figure className="home-communities__pic">
                <img src="/assets/IMG_8636.jpg" alt="Plantinera comunitaria" loading="lazy" />
              </figure>
              <figure className="home-communities__pic">
                <img src="/assets/IMG_8649.jpg" alt="Manos en la tierra" loading="lazy" />
              </figure>
            </div>
          </div>

          <div className="home-communities__copy reveal">
            <span className="eyebrow">Raíces del proyecto</span>
            <h2>
              Donde se cruzan
              <br/>
              <span className="hl-mint">la red, el surco y la organización.</span>
            </h2>
            <div className="home-communities__partners">
              {PARTNERS.map((p) => (
                <div key={p.title} className="home-partner">
                  <span className="home-partner__tag">{p.tag}</span>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============== LIBREINCU FEATURE ============== */}
      <section className="home-incu">
        <div className="container home-incu__inner">
          <div className="home-incu__pic reveal">
            <img src="/assets/incubadora.png" alt="Incubadora LibreIncu" loading="lazy" />
          </div>
          <div className="home-incu__copy reveal">
            <span className="eyebrow">LibreIncu · de la triple dependencia a la autonomía</span>
            <h2>Cuidar el huevo como acto político.</h2>
            <p>
              La producción avícola familiar enfrenta tres dependencias: <strong>genética</strong>
              (oligopolio del pollito híbrido), <strong>alimentaria</strong> (forrajes industriales)
              y <strong>tecnológica</strong> (incubadoras inaccesibles). LibreIncu actúa como cuña
              operativa: hardware abierto, control PID a 37,8 °C, humedad gestionada con
              microaspersor, rotación automática y conectividad mesh con ESP32.
            </p>
            <p className="home-incu__small">
              Una iniciativa de AlterMundi + CTO para las comunidades de la Agricultura Familiar,
              Campesina e Indígena de Córdoba, Argentina.
            </p>
            <a className="btn btn-ochre" href="/libreincu/">Visitar el sitio de LibreIncu →</a>
          </div>
        </div>
      </section>

      {/* ============== EQUIPO ============== */}
      <section className="home-team" id="equipo">
        <div className="container">
          <div className="home-team__head reveal">
            <span className="eyebrow">Quiénes sostienen esto</span>
            <h2>El equipo</h2>
            <p>Un núcleo pequeño que se amplía en cada proyecto con cooperativas, técnicxs y la red extendida de AlterMundi.</p>
          </div>

          <div className="home-team__grid">
            {TEAM.map((m, i) => (
              <article key={m.name} className="home-team__card reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="home-team__photo">
                  <img src={m.photo} alt={m.name} loading="lazy" />
                </div>
                <div className="home-team__meta">
                  <h3>{m.name}</h3>
                  <span className="home-team__role">{m.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============== CTA ============== */}
      <section className="home-cta">
        <div className="container home-cta__inner reveal">
          <div>
            <span className="eyebrow">Sumate</span>
            <h2>Si producís, investigás o acompañás procesos territoriales,<br/>esto también es para vos.</h2>
          </div>
          <a className="btn btn-ochre" href="mailto:info@altermundi.net">Empezar una conversación</a>
        </div>
      </section>
    </div>
  )
}

export default Home

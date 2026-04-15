import { useEffect, useRef } from 'react'
import './Home.css'
import LibreAgroMark from '../components/LibreAgroMark'

const TEAM = [
  {
    name: 'Fabricio Puzio',
    role: 'Coordinación y dirección técnica',
    photo: '/assets/fabrizio.jpg',
  },
  {
    name: 'Pablo Bustos',
    role: 'Hardware · sensores · nodos IoT',
    photo: '/assets/pablo.png',
  },
  {
    name: 'Javier Jorge',
    role: 'Software · backend · automatización',
    photo: '/assets/javier.png',
  },
  {
    name: 'Martín',
    role: 'Diseñador industrial',
    photo: '/assets/martin.png',
  },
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
        <div className="home-hero__grain" aria-hidden="true" />
        <div className="container home-hero__inner">
          <div className="home-hero__copy reveal">
            <span className="eyebrow">Agroecología viva</span>
            <p className="home-hero__lead">
              LibreAgro es un ecosistema de tecnologías abiertas para producción agroecológica.
              Trabajamos junto a comunidades de agricultura familiar de Córdoba: monitoreo
              ambiental, plantineras, automatización, e incubación avícola libre.
            </p>
            <div className="home-hero__actions">
              <a href="#comunidades" className="btn btn-primary">Conocé nuestro trabajo</a>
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

      {/* ============== COMUNIDADES ============== */}
      <section className="home-communities" id="comunidades">
        <div className="container home-communities__inner">
          <div className="home-communities__copy reveal">
            <span className="eyebrow">Trabajo con comunidades</span>
            <h2>
              No diseñamos para el campo,
              <br />
              <span className="hl-tierra">diseñamos con quienes lo trabajan.</span>
            </h2>
            <p>
              LibreAgro nace del encuentro entre AlterMundi, la <strong>Comunidad, Trabajo y Organización (CTO)</strong>
              y experiencias de agricultura familiar campesina e indígena. Lo que hacemos se discute en
              talleres, se prueba en invernaderos reales y se sostiene en redes de productorxs.
            </p>
            <ul className="home-communities__list">
              <li><span>18</span><p>organizaciones de agricultura familiar acompañadas en Córdoba.</p></li>
              <li><span>10</span><p>plantineras hortícolas planificadas para el ecosistema productivo.</p></li>
              <li><span>8</span><p>operaciones avícolas mejoradas con LibreIncu.</p></li>
            </ul>
          </div>

          <div className="home-communities__grid reveal">
            <figure className="home-communities__pic home-communities__pic--big">
              <img src="/assets/IMG_8488.jpg" alt="Trabajo con comunidades" loading="lazy" />
            </figure>
            <figure className="home-communities__pic">
              <img src="/assets/IMG_8636.jpg" alt="Plantinera comunitaria" loading="lazy" />
            </figure>
            <figure className="home-communities__pic">
              <img src="/assets/IMG_8649.jpg" alt="Equipo en territorio" loading="lazy" />
            </figure>
          </div>
        </div>
      </section>

      {/* ============== EQUIPO ============== */}
      <section className="home-team" id="equipo">
        <div className="container">
          <div className="home-team__head reveal">
            <span className="eyebrow">Quiénes sostienen esto</span>
            <h2>El equipo</h2>
            <p>
              Un núcleo pequeño que se amplía en cada proyecto con cooperativas, técnicxs y la red
              extendida de AlterMundi.
            </p>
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

      {/* ============== CTA FINAL ============== */}
      <section className="home-cta">
        <div className="container home-cta__inner reveal">
          <div>
            <span className="eyebrow">Sumate</span>
            <h2>Si producís, investigás o acompañás procesos territoriales,<br/>esto también es para vos.</h2>
          </div>
          <a className="btn btn-primary" href="mailto:info@altermundi.net">Empezar una conversación</a>
        </div>
      </section>
    </div>
  )
}

export default Home

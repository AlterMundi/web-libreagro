import './Header.css'
import type { Route } from '../App'

interface Props { current: Route }

const Header: React.FC<Props> = ({ current }) => {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#/" className="brand" aria-label="LibreAgro · inicio">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <path d="M16 3 C 9 9, 6 16, 8 23 C 10 28, 16 30, 16 30 C 16 30, 22 28, 24 23 C 26 16, 23 9, 16 3 Z"
                    fill="currentColor" opacity=".9"/>
              <path d="M16 12 C 14 16, 14 20, 16 26 M 16 16 C 18 17, 20 18, 21 20 M 16 16 C 14 17, 12 18, 11 20"
                    stroke="var(--hueso)" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="brand__name">
            Libre<strong>Agro</strong>
          </span>
        </a>

        <nav className="site-nav" aria-label="Principal">
          <a href="#/" className={current === 'home' ? 'is-active' : ''}>
            Inicio
          </a>
          <a href="#/plantineras" className={current === 'plantineras' ? 'is-active' : ''}>
            Plantineras
          </a>
          <a href="/libreincu/" className="site-nav__external">
            LibreIncu
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M7 17 L17 7" />
              <path d="M9 7 H17 V15" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header

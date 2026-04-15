import './LibreAgroMark.css'

/**
 * Animated LibreAgro brand mark.
 * - Sun pulsing in background
 * - Sprout growing on letter A
 * - Wordmark fade/slide in
 * - Soil ripple beneath
 * Respects prefers-reduced-motion via CSS.
 */
const LibreAgroMark: React.FC = () => {
  return (
    <div className="lam" role="img" aria-label="LibreAgro">
      {/* Sun */}
      <div className="lam-sun" aria-hidden="true">
        <div className="lam-sun__core" />
        <div className="lam-sun__rays">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} style={{ transform: `rotate(${i * 30}deg)` }} />
          ))}
        </div>
      </div>

      {/* Wordmark */}
      <div className="lam-word">
        <span className="lam-word__libre">Libre</span>
        <span className="lam-word__agro">
          <span className="lam-word__agro-letter lam-word__agro-letter--a">A</span>
          <span className="lam-word__agro-letter">g</span>
          <span className="lam-word__agro-letter">r</span>
          <span className="lam-word__agro-letter">o</span>

          {/* Sprout growing on the A */}
          <svg className="lam-sprout" viewBox="0 0 60 90" aria-hidden="true">
            <path className="lam-sprout__stem" d="M30 88 L30 36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path className="lam-sprout__leafL" d="M30 56 C 14 50, 8 38, 12 26 C 22 30, 30 42, 30 56 Z" fill="currentColor" />
            <path className="lam-sprout__leafR" d="M30 44 C 46 40, 52 28, 50 14 C 38 18, 30 30, 30 44 Z" fill="currentColor" />
            <circle className="lam-sprout__seed" cx="30" cy="36" r="3.4" fill="currentColor" />
          </svg>
        </span>
      </div>

      {/* Surco / ripple */}
      <div className="lam-soil" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>

      {/* Floating particles */}
      <div className="lam-bits" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`lam-bits__bit lam-bits__bit--${i % 4}`} style={{
            left: `${(i * 7.3) % 100}%`,
            animationDelay: `${(i * 0.45) % 6}s`,
            animationDuration: `${5 + (i % 5)}s`,
          }} />
        ))}
      </div>

      {/* Tagline */}
      <div className="lam-tagline">
        <span>Tecnologías abiertas</span>
        <span className="lam-tagline__dot" aria-hidden="true">·</span>
        <span>Agroecología viva</span>
      </div>
    </div>
  )
}

export default LibreAgroMark

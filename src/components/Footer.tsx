import './Footer.css'

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <h3>LibreAgro</h3>
          <p>Tecnología libre para una agroecología viva. Tejida con comunidades, cooperativas y técnicxs del territorio.</p>
        </div>

        <div className="site-footer__col">
          <h5>Recorridos</h5>
          <ul>
            <li><a href="#/">Inicio</a></li>
            <li><a href="#/plantineras">Plantineras</a></li>
            <li><a href="/libreincu/">LibreIncu ↗</a></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h5>Ecosistema</h5>
          <ul>
            <li><a href="https://altermundi.net" target="_blank" rel="noopener">AlterMundi ↗</a></li>
            <li><a href="https://github.com/altermundi" target="_blank" rel="noopener">GitHub ↗</a></li>
            <li><a href="mailto:info@altermundi.net">info@altermundi.net</a></li>
          </ul>
        </div>

        <div className="site-footer__col site-footer__cta">
          <h5>¿Querés sumarte?</h5>
          <p>Productorxs, técnicxs, cooperativas: la red está abierta.</p>
          <a className="btn btn-ghost" href="mailto:info@altermundi.net">Escribinos</a>
        </div>
      </div>

      <div className="site-footer__bottom container">
        <span>© {new Date().getFullYear()} LibreAgro · AlterMundi · CTO</span>
        <span className="site-footer__license">Hecho con código libre · CC BY-SA 4.0</span>
      </div>
    </footer>
  )
}

export default Footer

import { Link } from 'react-router-dom'
import logo from '../v60-logo.svg'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-section-about">
            <Link to="/" className="footer-logo">
              <img src={logo} alt="V60 Logo" className="footer-logo-image" />
              <div className="footer-logo-text">
                <h3>E. Vilde tee 60</h3>
                <p>korteriühistu</p>
              </div>
            </Link>
            <p className="footer-description">
              Meie kogukonna veebiportaal, kus leiate kõik vajaliku info ja teenused.
            </p>
          </div>
          <div className="footer-section">
            <h4>Kontakt</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-icon">✉</span>
                <a href="mailto:juhatus@vilde60.ee">juhatus@vilde60.ee</a>
              </li>
              <li>
                <span className="footer-icon">📞</span>
                <a href="tel:53334377">53 334 377</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Kiired lingid</h4>
            <ul className="footer-links">
              <li><Link to="/naidud">Veenäitude teatamine</Link></li>
              <li><Link to="/kontaktandmed">Kontaktandmed</Link></li>
              <li><Link to="/dokumendid">Dokumendid</Link></li>
              <li><Link to="/autod">Parkimine</Link></li>
              <li><Link to="/arve">Arve e-postile</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Info</h4>
            <ul className="footer-links">
              <li><Link to="/juhatus">Juhatus</Link></li>
              <li><Link to="/aruanded">Aruanded</Link></li>
              <li><Link to="/protokollid">Protokollid</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-divider"></div>
        <div className="footer-bottom">
          <p>&copy; 2025 E. Vilde tee 60 korteriühistu. Kõik õigused kaitstud.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

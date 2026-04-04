import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">🍰</span>
              <span className="footer__logo-name">Instante de Azúcar</span>
            </div>
            <p className="footer__tagline">
              Creando momentos dulces, un postre a la vez.
            </p>
          </div>

          <div className="footer__links">
            <h4>Navegación</h4>
            <ul>
              <li>
                <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')}>
                  Inicio
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#products" onClick={(e) => handleNavClick(e, 'products')}>
                  Postres
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__contact">
            <h4>Contacto</h4>
            <ul>
              <li>
                <span className="footer__contact-icon">📍</span>
                Tu ciudad, Córdoba, Ver
              </li>
              <li>
                <a
                  href="https://www.instagram.com/instante_de_azucar/?utm_source=ig_web_button_share_sheet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__instagram-link"
                  id="instagram-link"
                >
                  <svg
                    className="footer__instagram-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  instante-de-azucar
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__divider"></div>

        <div className="footer__bottom">
          <p>
            © {currentYear} Instante de Azúcar. Todos los derechos reservados.
          </p>
          <p className="footer__made">
            Hecho con <span className="footer__heart">♥</span> y mucha azúcar
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

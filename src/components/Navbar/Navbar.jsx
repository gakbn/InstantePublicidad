import { useState, useEffect } from 'react';
import './Navbar.css';
import logoImg from '../../assets/conejooscuro.png';
import logoImg2 from '../../assets/chicaoscura.png';


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Inicio', target: 'hero' },
    { label: 'Nosotros', target: 'about' },
    { label: 'Postres', target: 'products' },
    { label: 'Contacto', target: 'footer' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__container container">
        <a
          href="#hero"
          className="navbar__brand"
          onClick={(e) => handleNavClick(e, 'hero')}
        >
          <img className="navbar__logo" src={logoImg} alt="Instante de Azúcar logo" />
          <span className="navbar__name">Instante de Azúcar</span>
        </a>

        {/* Desktop links */}
        <ul className="navbar__links navbar__links--desktop">
          {navLinks.map((link) => (
            <li key={link.target}>
              <a
                href={`#${link.target}`}
                className="navbar__link"
                onClick={(e) => handleNavClick(e, link.target)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className={`navbar__toggle ${isOpen ? 'navbar__toggle--active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menú de navegación"
          id="nav-toggle"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="navbar__toggle-icon"
          >
            {isOpen ? (
              <>
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`navbar__dropdown ${isOpen ? 'navbar__dropdown--open' : ''}`}>
        <ul className="navbar__dropdown-links">
          {navLinks.map((link, index) => (
            <li
              key={link.target}
              className="navbar__dropdown-item"
              style={{ animationDelay: isOpen ? `${index * 0.05}s` : '0s' }}
            >
              <a
                href={`#${link.target}`}
                className="navbar__dropdown-link"
                onClick={(e) => handleNavClick(e, link.target)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

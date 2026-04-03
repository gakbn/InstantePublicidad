import './Hero.css';

function Hero() {
  const handleExplore = (e) => {
    e.preventDefault();
    const target = document.getElementById('products');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="hero__bg-pattern"></div>
      <div className="hero__content container">
        <span className="hero__badge">✨ Postres Artesanales</span>
        <h1 className="hero__title">
          Cada bocado, un
          <span className="hero__title-accent"> instante</span>
          <br /> de felicidad
        </h1>
        <p className="hero__subtitle">
          Creamos postres tradicionales con dedicación y calidad, para que cada
          momento sea un recuerdo especial.
        </p>
        <div className="hero__actions">
          <a href="#products" className="hero__cta" onClick={handleExplore}>
            Descubre nuestros postres
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
}

export default Hero;

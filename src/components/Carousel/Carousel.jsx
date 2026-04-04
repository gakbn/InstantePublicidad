import { useState, useEffect, useCallback } from 'react';
import './Carousel.css';

import zarzamoraImg from '../../assets/products/cheesecake_zarzamora.png';
import tortugaImg from '../../assets/products/cheesecake_tortuga.png';
import oreoImg from '../../assets/products/cheesecake_oreo.png';
import manzanaImg from '../../assets/products/cheesecake_manzana.png';

import CupcakesImg from '../../assets/products/Cupcakes.jpg';
import RoldecanelaImg from '../../assets/products/Roldecanela.jpg';
import PanquenaranjaImg from '../../assets/products/Panquenaranja.jpg';
import MostachonImg from '../../assets/products/Mostachon.jpg';

const carouselItems = [

  { id: 'Cupcakes', name: 'Cup Cakes', image: CupcakesImg },
  { id: 'Roldecanela', name: 'Rol de canela', image: RoldecanelaImg },
  { id: 'Panquenaranja', name: 'Panque de naranja', image: PanquenaranjaImg },
  { id: 'Mostachon', name: 'Mostachon', image: MostachonImg },
];

function Carousel() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % carouselItems.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  const handleInteraction = () => {
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <section className="carousel-section" id="carousel">
      <div className="container">
        <div className="section-header">
          <h2>Más Sabores</h2>
          <p>Descubre más opciones deliciosas de nuestro menú</p>
        </div>

        <div className="carousel">
          <div className="carousel__viewport">
            <div
              className="carousel__track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {carouselItems.map((item) => (
                <div className="carousel__slide" key={item.id}>
                  <div className="carousel__image-wrapper">
                    <img
                      src={item.image}
                      alt={`Cheesecake ${item.name}`}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="carousel__slide-title">{item.name}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <button
            className="carousel__btn carousel__btn--prev"
            onClick={() => { prev(); handleInteraction(); }}
            aria-label="Anterior"
            id="carousel-prev"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="carousel__btn carousel__btn--next"
            onClick={() => { next(); handleInteraction(); }}
            aria-label="Siguiente"
            id="carousel-next"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Dots */}
          <div className="carousel__dots">
            {carouselItems.map((item, index) => (
              <button
                key={item.id}
                className={`carousel__dot ${index === current ? 'carousel__dot--active' : ''}`}
                onClick={() => { setCurrent(index); handleInteraction(); }}
                aria-label={`Ir a ${item.name}`}
                id={`carousel-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Carousel;

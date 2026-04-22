import { useEffect, useRef } from 'react';
import './About.css';

import ambianceImg from '../../assets/about_ambiance.jpg';
import makingImg from '../../assets/about_making.jpg';
import ingredientsImg from '../../assets/about_ingredients.jpg';

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const valores = [
    {
      icon: '🤗',
      title: 'Calidez',
      description:
        'Brindar un ambiente acogedor que haga sentir a cada persona como en casa.',
    },
    {
      icon: '🍮',
      title: 'Tradición',
      description:
        'Mantener el sabor y la esencia de los postres tradicionales que evocan recuerdos y emociones.',
    },
    {
      icon: '⭐',
      title: 'Calidad',
      description:
        'Utilizar ingredientes y procesos que garanticen sabor, frescura y buena presentación.',
    },
  ];

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <h2>Nosotros</h2>
          <p>
            Creamos experiencias cálidas y memorables a través de postres
            tradicionales
          </p>
        </div>

        {/* Misión — Texto + Imagen */}
        <div className="about__row fade-in">
          <div className="about__row-text">
            <div className="about__card-icon">🎯</div>
            <h3>Misión</h3>
            <p>
              Ofrecer postres tradicionales preparados con dedicación y calidad,
              creando un espacio acogedor donde familias, parejas, estudiantes y
              trabajadores puedan disfrutar un momento dulce, relajarse y
              convertir cada bocado en un recuerdo especial.
            </p>
          </div>
          <div className="about__row-image">
            <img
              src={ambianceImg}
              alt="Ambiente cálido de nuestra pastelería"
              loading="lazy"
            />
          </div>
        </div>

        {/* Visión — Imagen + Texto (invertido) */}
        <div className="about__row about__row--reverse fade-in">
          <div className="about__row-text">
            <div className="about__card-icon">🔭</div>
            <h3>Visión</h3>
            <p>
              Para 2030 instante de azúcar es un espacio reconocido por
              brindar experiencias cálidas y memorables a través de postres
              tradicionales, siendo el lugar favorito donde las personas pueden
              hacer una pausa en su día y compartir momentos felices.
            </p>
          </div>
          <div className="about__row-image">
            <img
              src={makingImg}
              alt="Preparación artesanal de cheesecake"
              loading="lazy"
            />
          </div>
        </div>

        {/* Valores con imagen de fondo */}
        <div className="about__valores-section fade-in">
          <div className="about__valores-image">
            <img
              src={ingredientsImg}
              alt="Ingredientes de calidad"
              loading="lazy"
            />
          </div>
          <div className="about__valores-content">
            <h3 className="about__valores-title">Nuestros Valores</h3>
            <div className="about__valores-grid">
              {valores.map((valor) => (
                <div className="about__valor" key={valor.title}>
                  <span className="about__valor-icon">{valor.icon}</span>
                  <div>
                    <h4>{valor.title}</h4>
                    <p>{valor.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Personalidad */}
        <div className="about__personality fade-in">
          <div className="about__personality-content">
            <span className="about__personality-label">Nuestra Personalidad</span>
            <p>
              La personalidad de nuestra marca se caracteriza por ser cálida,
              cercana y alegre, buscando que las personas se sientan cómodas y
              relajadas mientras disfrutan de sus postres. También manteniendo la
              esencia basada en los postres clásicos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

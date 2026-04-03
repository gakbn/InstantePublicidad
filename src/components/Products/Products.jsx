import { useEffect, useRef } from 'react';
import ProductCard from './ProductCard';
import './Products.css';

import kinderImg from '../../assets/products/cheesecake_kinder.png';
import lotusImg from '../../assets/products/cheesecake_lotus.png';
import ferreroImg from '../../assets/products/cheesecake_ferrero.png';
import frutosImg from '../../assets/products/cheesecake_frutos.png';

const products = [
  {
    id: 'kinder-bueno',
    name: 'Kinder Bueno',
    description:
      'Base de galleta María, cheesecake frío con cobertura de chocolate y decoración de chantilly con Kinder Bueno.',
    image: kinderImg,
    prices: { Ch: 70, M: 400, G: 600 },
  },
  {
    id: 'lotus',
    name: 'Lotus',
    description:
      'Base de galleta Lotus con crema Lotus y galletas.',
    image: lotusImg,
    prices: { Ch: 70, M: 435, G: 635 },
  },
  {
    id: 'ferrero',
    name: 'Ferrero',
    description:
      'Base de galleta María con betún de queso crema, Ferrero y crema de avellanas.',
    image: ferreroImg,
    prices: { Ch: 70, M: 410, G: 615 },
  },
  {
    id: 'frutos-rojos',
    name: 'Frutos Rojos',
    description:
      'Base de galleta María con salsa de frutos rojos y chantilly; tamaños M y G incluyen frutos rojos.',
    image: frutosImg,
    prices: { Ch: 60, M: 355, G: 585 },
  },
];

function Products() {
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
      { threshold: 0.05 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="products" id="products" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <h2>Nuestros Postres</h2>
          <p>
            Cheesecakes artesanales preparados con los mejores ingredientes
          </p>
        </div>

        <div className="products__grid fade-in">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="products__note fade-in">
          <p>
            Todos nuestros cheesecakes están disponibles en tres tamaños:
            <strong> Chico (10cm)</strong>, <strong>Mediano (18cm)</strong> y
            <strong> Grande (25cm)</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Products;

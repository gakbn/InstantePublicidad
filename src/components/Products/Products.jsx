import { useEffect, useRef } from 'react';
import ProductCard from './ProductCard';
import './Products.css';

import fresaImg from '../../assets/products/fresa.jpg';
import tortugaImg from '../../assets/products/tortuga.jpg';
import zarzamoraImg from '../../assets/products/zarzamora.jpg';
import brownieImg from '../../assets/products/brownie.jpg';

const products = [
  {
    id: 'Mermelada-fresa',
    name: 'Mermelada de fresa',
    description:
      'Base de galleta María con mermelada de fresa y chantilly; tamaños M y G también llevan fresas.',
    image: fresaImg,
    prices: { Ch: 55, M: 335, G: 595 },
  },
  {
    id: 'Mermelada-zarzamora',
    name: 'Mermelada de zarzamora',
    description:
      'Base de galletas Marías, cubierta de mermelada de zarzamora y terminado con crema chantilly.',
    image: zarzamoraImg,
    prices: { Ch: 55, M: 290, G: 550 },
  },
  {
    id: 'tortuga',
    name: 'Tortuga',
    description:
      'Base de galleta Oreo, decorado con dulce de leche, chocolate y chispas de chocolate.',
    image: tortugaImg,
    prices: { Ch: 60, M: 345, G: 595 },
  },
  {
    id: 'brownie',
    name: 'Brownie',
    description:
      'Base de galleta María con crema de avellanas y trocitos de brownie.',
    image: brownieImg,
    prices: { Ch: 70, M: 425, G: 635 },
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

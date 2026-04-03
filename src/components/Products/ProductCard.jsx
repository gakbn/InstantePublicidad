import { useState } from 'react';

function ProductCard({ product }) {
  const [selectedSize, setSelectedSize] = useState('Ch');

  const sizes = [
    { key: 'Ch', label: 'Ch', dimension: '10cm' },
    { key: 'M', label: 'M', dimension: '18cm' },
    { key: 'G', label: 'G', dimension: '25cm' },
  ];

  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        <img
          src={product.image}
          alt={`Cheesecake ${product.name}`}
          className="product-card__image"
          loading="lazy"
        />
        <div className="product-card__overlay">
          <span className="product-card__tag">Cheesecake</span>
        </div>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__description">{product.description}</p>

        <div className="product-card__size-selector">
          {sizes.map((size) => (
            <button
              key={size.key}
              className={`product-card__size-btn ${
                selectedSize === size.key ? 'product-card__size-btn--active' : ''
              }`}
              onClick={() => setSelectedSize(size.key)}
              id={`size-${product.id}-${size.key}`}
            >
              <span className="product-card__size-label">{size.label}</span>
              <span className="product-card__size-dim">{size.dimension}</span>
            </button>
          ))}
        </div>

        <div className="product-card__price">
          <span className="product-card__price-value">
            ${product.prices[selectedSize]}
          </span>
          <span className="product-card__price-unit">MXN</span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

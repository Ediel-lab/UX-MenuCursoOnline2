import React, { useState } from 'react';
import './ProductCard.css';

interface ProductProps {
  image: string;
  name: string;
  price: string;
}

const ProductCard: React.FC<ProductProps> = ({ image, name, price }) => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 1000); // feedback visual temporário
  };

  return (
    <div className="card">
      <img src={image} alt={name} className="card-image" />
      <h3 className="card-title">{name}</h3>
      <p className="card-price">{price}</p>
      <button
        className={`card-button ${clicked ? 'clicked' : ''}`}
        onClick={handleClick}
      >
        {clicked ? '✔️ Adicionado' : 'Comprar'}
      </button>
    </div>
  );
};

export default ProductCard;

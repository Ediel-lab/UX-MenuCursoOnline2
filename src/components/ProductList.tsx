import React from 'react';
import ProductCard from './ProductCard';

const products = [
  {
    image: 'https://via.placeholder.com/150',
    name: 'Curso de UX Design',
    price: 'R$ 199,00',
  },
  {
    image: 'https://via.placeholder.com/150',
    name: 'Curso de React Avançado',
    price: 'R$ 249,00',
  },
  {
    image: 'https://via.placeholder.com/150',
    name: 'Curso de TypeScript',
    price: 'R$ 179,00',
  },
];

const ProductList: React.FC = () => {
  return (
    <div className="product-list">
      {products.map((prod, index) => (
        <ProductCard key={index} {...prod} />
      ))}
    </div>
  );
};

export default ProductList;

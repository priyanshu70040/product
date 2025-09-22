import React from 'react';

const ProductCard = ({ name, price, stock }) => (
  <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
    <h3>{name}</h3>
    <p>Price: ${price}</p>
    <p>Stock: {stock ? 'In Stock' : 'Out of Stock'}</p>
  </div>
);

export default ProductCard;
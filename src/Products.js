import React from 'react';
import { useShopContext } from './Shop';

// Create the ProductList component
export default function ProductList() {
  const { products, addToCart } = useShopContext();
  const addToCartHandler = (e, productId) => {
    e.preventDefault();
    addToCart(productId);
  };
  return (
    <div className="container">
      <div className="card content" data-key="product-1">
        {products.map((product) => (
          <div key={product.id}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>Rs. {product.price}</p>
            <p>
              <button
                data-testid="add-to-cart"
                disabled={product.stock > 0 ? '' : 'disabled'}
                onClick={(e) => addToCartHandler(e, product.id)}
              >
                {product.stock > 0 ? 'Add To Cart' : 'Sold Out'}
              </button>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

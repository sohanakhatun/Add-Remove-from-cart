import React from 'react';
import { useShopContext } from './Shop';

export default function Cart() {
  const { cart, removeFromCart, addToCart } = useShopContext(); // Need removeFromCart function
  console.log(cart);
  const cartTotal = cart.reduce((acc, product) => {
    return (acc += parseInt(product.price) * parseInt(product.quantity));
  }, 0);

  function decreaseQuantitiyHandler(e, productId) {
    e.preventDefault();
    removeFromCart(productId);
  }

  function increaseQuantitytHandler(e, productId) {
    e.preventDefault();
    addToCart(productId);
  }
  return (
    <>
      {cart.map((item) => (
        <>
          <div key={item.id}>
            {' '}
            {/* Added key prop */}
            <div
              style={{
                marginTop: '1em',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span>{item.quantity} </span>x<span> {item.name}</span>
              </div>
              <div>
                <button
                  data-testid="decrement"
                  onClick={(e) => decreaseQuantitiyHandler(e, item.id)}
                >
                  -
                </button>{' '}
                <button
                  data-testid="increment"
                  onClick={(e) => increaseQuantitytHandler(e, item.id)}
                >
                  +
                </button>{' '}
                Rs. {item.price}
              </div>
            </div>
            <hr />
          </div>
        </>
      ))}
      {cart.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: '1em',
            fontWeight: 'bold',
          }}
        >
          <span>Total</span>
          <span>Rs. {cartTotal}</span> {/* Dynamic total */}
        </div>
      )}
    </>
  );
}

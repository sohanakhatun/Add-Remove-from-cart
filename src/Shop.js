import React, { createContext, useContext, useState } from 'react';

// Create the ShopContext
const ShopContext = createContext({
  products: [],
  cart: [],
  addToCart: (id) => {},
});

// Create the ProductsProvider component
export default function ShopProvider({ products, children }) {
  const addToCart = (productId) => {
    products.map((product) => {
      if (product.id === productId) {
        setCart((prevCart) => {
          const existingProduct = prevCart.find(
            (item) => item.id === product.id
          );
          if (existingProduct) {
            return prevCart.map((item) => {
              if (item.id === productId) {
                if (item.stock === item.quantity) {
                  console.log('max quantity added');
                  return item;
                } else {
                  return { ...item, quantity: item.quantity + 1 };
                }
              } else {
                return item;
              }
            });
          } else {
            return [...prevCart, { ...product, quantity: 1 }];
          }
        });
      }
    });
  };

  // In your Shop context
  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === productId);
      if (existingProduct.quantity > 1) {
        return prevCart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return prevCart.filter((item) => item.id !== existingProduct.id);
      }
    });
  };

  const [cart, setCart] = useState([]);

  return (
    <ShopContext.Provider value={{ products, addToCart, cart, removeFromCart }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShopContext() {
  return useContext(ShopContext);
}

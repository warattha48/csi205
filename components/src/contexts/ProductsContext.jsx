import React, { createContext, useContext, useEffect, useState } from 'react';
import { products as initialProducts } from '../data/products';


const ProductsContext = createContext();

export const useProducts = () => useContext(ProductsContext);

const STORAGE_KEY = 'shop_products_v1';

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // ignore
    }
    // clone to avoid mutation of imported constant
    return initialProducts.map(p => ({ ...p }));
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
      // ignore
    }
  }, [products]);

  // Decrement stock for all items in cart. Returns an array of failures if any.
  const decrementStocks = (cartItems) => {
    const failures = [];

    // First, check if all items have enough stock.
    for (const cartItem of cartItems) {
      const product = products.find(p => p.id === cartItem.id);
      if (!product || product.stock < cartItem.quantity) {
        failures.push({
          id: cartItem.id,
          want: cartItem.quantity,
          have: product ? product.stock : 0,
        });
      }
    }

    // If there are any failures, do not update stocks and return the failures.
    if (failures.length > 0) {
      return failures;
    }

    // If all checks pass, update the stocks.
    setProducts(currentProducts =>
      currentProducts.map(p => {
        const cartItem = cartItems.find(c => c.id === p.id);
        if (cartItem) {
          return { ...p, stock: p.stock - cartItem.quantity };
        }
        return p;
      })
    );

    // Return an empty array to indicate success.
    return [];
  };

  const updateStock = (productId, newStock) => {
    setProducts(current => current.map(p => p.id === productId ? { ...p, stock: newStock } : p));
  };

  const resetProductsToInitial = () => {
    setProducts(initialProducts.map(p => ({ ...p })));
  };

  const value = { products, decrementStocks, updateStock, resetProductsToInitial };

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
};

export default ProductsContext;
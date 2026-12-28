import { createContext, useContext, useMemo, useState } from "react";

const ShopContext = createContext(null);
export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const addToCart = (product, size = "M") => {
    setCart(current => {
      const found = current.find(item => item.id === product.id && item.size === size);
      return found
        ? current.map(item => item.id === product.id && item.size === size ? { ...item, qty: item.qty + 1 } : item)
        : [...current, { ...product, size, qty: 1 }];
    });
  };
  const removeFromCart = (id, size) => setCart(current => current.filter(item => !(item.id === id && item.size === size)));
  const updateQty = (id, size, qty) => setCart(current => current.map(item => item.id === id && item.size === size ? { ...item, qty: Math.max(1, qty) } : item));
  const clearCart = () => setCart([]);
  const count = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);
  return <ShopContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, count, subtotal }}>{children}</ShopContext.Provider>;
}
export const useShop = () => useContext(ShopContext);

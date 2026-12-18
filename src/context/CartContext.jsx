import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getProductById } from "../data/product";

export const CartContext = createContext(null);

const STORAGE_KEY = "shophub-cart";

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    // Keep only entries that still map to a real product.
    return Array.isArray(raw)
      ? raw.filter((item) => getProductById(item.id) && item.qty > 0)
      : [];
  } catch {
    return [];
  }
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart); // [{ id, qty }]
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function showToast(message) {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }

  function addToCart(id, qty = 1) {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { id, qty }];
    });
    const product = getProductById(id);
    if (product) showToast(`${product.name} added to your cart`);
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function setQty(id, qty) {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  }

  function clearCart() {
    setItems([]);
  }

  const detailed = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        product: getProductById(item.id),
        lineTotal: getProductById(item.id).price * item.qty,
      })),
    [items]
  );

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = detailed.reduce((sum, item) => sum + item.lineTotal, 0);

  const value = {
    items: detailed,
    count,
    subtotal,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    toast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

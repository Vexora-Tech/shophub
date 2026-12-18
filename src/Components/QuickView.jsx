import { useEffect, useState } from "react";
import { formatPrice } from "../data/product";
import { useCart } from "../context/CartContext";
import { CartIcon, CheckIcon, CloseIcon, MinusIcon, PlusIcon } from "./icons";

export default function QuickView({ product, onClose }) {
  const { addToCart, openCart } = useCart();
  const [qty, setQtyLocal] = useState(1);

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  function handleAdd() {
    addToCart(product.id, qty);
    onClose();
    openCart();
  }

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-label={`${product.name} details`}>
      <button type="button" className="drawer-scrim" aria-label="Close details" onClick={onClose} />
      <div className="quick-view">
        <button type="button" className="icon-button quick-view-close" onClick={onClose} aria-label="Close details">
          <CloseIcon />
        </button>
        <div className="quick-view-media">
          <img src={product.image} alt={product.name} />
          <span className="product-category">{product.category}</span>
        </div>
        <div className="quick-view-body">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="quick-view-price">{formatPrice(product.price)}</p>
          <p className="quick-view-description">{product.description}</p>
          <ul className="highlight-list">
            {product.highlights.map((highlight) => (
              <li key={highlight}>
                <CheckIcon size={15} /> {highlight}
              </li>
            ))}
          </ul>
          <div className="quick-view-actions">
            <div className="qty-controls qty-controls-large" aria-label="Quantity">
              <button type="button" onClick={() => setQtyLocal(Math.max(1, qty - 1))} aria-label="Decrease quantity">
                <MinusIcon size={15} />
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQtyLocal(qty + 1)} aria-label="Increase quantity">
                <PlusIcon size={15} />
              </button>
            </div>
            <button type="button" className="btn btn-primary btn-large quick-view-add" onClick={handleAdd}>
              <CartIcon size={18} /> Add to cart — {formatPrice(product.price * qty)}
            </button>
          </div>
          <p className="quick-view-note">Demo product listing. Adding to cart saves it locally in your browser.</p>
        </div>
      </div>
    </div>
  );
}

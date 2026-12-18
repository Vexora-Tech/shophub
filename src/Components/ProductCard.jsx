import { useEffect, useRef, useState } from "react";
import { formatPrice } from "../data/product";
import { useCart } from "../context/CartContext";
import { CheckIcon, EyeIcon, PlusIcon } from "./icons";

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleAdd() {
    addToCart(product.id);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-category">{product.category}</span>
        <button
          type="button"
          className="quick-view-button"
          onClick={() => onQuickView(product)}
        >
          <EyeIcon size={17} /> Quick view
        </button>
      </div>

      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <p className="product-price">{formatPrice(product.price)}</p>
          <button
            type="button"
            className={`add-button${added ? " is-added" : ""}`}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? <CheckIcon size={16} /> : <PlusIcon size={16} />}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}

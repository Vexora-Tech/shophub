import { useEffect } from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../data/product";
import { useCart } from "../context/CartContext";
import { ArrowRightIcon, BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from "./icons";

export default function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, setQty, removeFromCart } = useCart();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="drawer-root" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button type="button" className="drawer-scrim" aria-label="Close cart" onClick={closeCart} />
      <aside className="drawer">
        <header className="drawer-header">
          <h2>
            Your cart{" "}
            <span className="drawer-count">
              {count} item{count === 1 ? "" : "s"}
            </span>
          </h2>
          <button type="button" className="icon-button" onClick={closeCart} aria-label="Close cart">
            <CloseIcon />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <span className="drawer-empty-icon">
              <BagIcon size={30} />
            </span>
            <h3>Your cart is empty</h3>
            <p>Add a few desk essentials and they will show up here. Your cart is saved in this browser.</p>
            <button type="button" className="btn btn-primary" onClick={closeCart}>
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer-items">
              {items.map(({ product, qty, lineTotal }) => (
                <li className="drawer-item" key={product.id}>
                  <img src={product.image} alt="" className="drawer-item-image" />
                  <div className="drawer-item-details">
                    <div className="drawer-item-top">
                      <h3>{product.name}</h3>
                      <button
                        type="button"
                        className="icon-button icon-button-small"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                    <p className="drawer-item-unit">{formatPrice(product.price)} each</p>
                    <div className="drawer-item-bottom">
                      <div className="qty-controls" aria-label={`Quantity for ${product.name}`}>
                        <button type="button" onClick={() => setQty(product.id, qty - 1)} aria-label="Decrease quantity">
                          <MinusIcon size={14} />
                        </button>
                        <span>{qty}</span>
                        <button type="button" onClick={() => setQty(product.id, qty + 1)} aria-label="Increase quantity">
                          <PlusIcon size={14} />
                        </button>
                      </div>
                      <p className="drawer-item-total">{formatPrice(lineTotal)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="drawer-footer">
              <div className="drawer-subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="drawer-note">
                Demo storefront — checkout is a placeholder and no payment will be taken.
              </p>
              <Link to="/checkout" className="btn btn-primary btn-block btn-large" onClick={closeCart}>
                Go to checkout <ArrowRightIcon size={18} />
              </Link>
              <button type="button" className="btn btn-ghost btn-block" onClick={closeCart}>
                Continue shopping
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

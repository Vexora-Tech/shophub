import { Link } from "react-router-dom";
import { formatPrice } from "../data/product";
import { useCart } from "../context/CartContext";
import { ArrowRightIcon, BagIcon, LockIcon } from "../Components/icons";

// Checkout is intentionally an honest placeholder: this demo has no
// payment provider, so no order is placed and no card details are asked for.
export default function Checkout() {
  const { items, count, subtotal, openCart } = useCart();

  return (
    <main className="page container">
      <div className="checkout-heading">
        <p className="eyebrow">Checkout</p>
        <h1>Review your cart</h1>
        <p className="checkout-demo-banner" role="note">
          <LockIcon size={17} />
          <span>
            <strong>Demo placeholder:</strong> ShopHub does not process payments
            or place real orders. This page shows exactly what a checkout step
            would summarise — nothing is charged.
          </span>
        </p>
      </div>

      {items.length === 0 ? (
        <div className="empty-state checkout-empty">
          <span className="drawer-empty-icon">
            <BagIcon size={30} />
          </span>
          <h2>Your cart is empty</h2>
          <p>Add something from the collection first, then come back here to review it.</p>
          <Link to="/#shop" className="btn btn-primary btn-large">
            Browse products <ArrowRightIcon size={18} />
          </Link>
        </div>
      ) : (
        <div className="checkout-grid">
          <section className="checkout-card" aria-label="Cart items">
            <h2>
              Items <span className="drawer-count">{count}</span>
            </h2>
            <ul className="checkout-items">
              {items.map(({ product, qty, lineTotal }) => (
                <li className="checkout-item" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="checkout-item-details">
                    <h3>{product.name}</h3>
                    <p>
                      {product.category} · {formatPrice(product.price)} × {qty}
                    </p>
                  </div>
                  <p className="checkout-item-total">{formatPrice(lineTotal)}</p>
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn-ghost" onClick={openCart}>
              Edit cart
            </button>
          </section>

          <aside className="checkout-card checkout-summary" aria-label="Order summary">
            <h2>Summary</h2>
            <dl className="summary-rows">
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>Not calculated (demo)</dd>
              </div>
              <div>
                <dt>Taxes</dt>
                <dd>Not calculated (demo)</dd>
              </div>
              <div className="summary-total">
                <dt>Total due today</dt>
                <dd>$0.00 — no payment taken</dd>
              </div>
            </dl>
            <button type="button" className="btn btn-primary btn-large btn-block" disabled>
              Payment not implemented
            </button>
            <p className="checkout-note">
              In a production store this is where a payment provider (for
              example Stripe or Razorpay) would be integrated.
            </p>
            <Link to="/#shop" className="btn btn-ghost btn-block">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

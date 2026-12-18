import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { BagIcon, CartIcon } from "./icons";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { count, openCart } = useCart();

  return (
    <header className="site-header">
      <div className="announcement">
        <span>Demo storefront</span>
        <span className="announcement-dot" aria-hidden="true" />
        <span>Built with React, React Router &amp; Context API</span>
        <span className="announcement-dot" aria-hidden="true" />
        <span>No real orders or payments</span>
      </div>

      <nav className="navbar" aria-label="Main">
        <div className="container navbar-inner">
          <Link to="/" className="brand" aria-label="ShopHub home">
            <span className="brand-mark">
              <BagIcon size={21} />
            </span>
            <span className="brand-name">
              Shop<em>Hub</em>
            </span>
          </Link>

          <div className="navbar-links">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
              Home
            </NavLink>
            <a href="/#shop" className="nav-link">
              Shop
            </a>
            <NavLink to="/checkout" className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
              Checkout
            </NavLink>
          </div>

          <div className="navbar-actions">
            <button
              type="button"
              className="cart-button"
              onClick={openCart}
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            >
              <CartIcon size={20} />
              <span className="cart-button-label">Cart</span>
              {count > 0 && (
                <span className="cart-badge" key={count}>
                  {count}
                </span>
              )}
            </button>

            {user ? (
              <div className="navbar-user">
                <span className="user-chip" title={user.email}>
                  <span className="user-avatar">{user.email.charAt(0).toUpperCase()}</span>
                  <span className="user-email">{user.email}</span>
                </span>
                <button type="button" className="btn btn-ghost btn-small" onClick={logout}>
                  Log out
                </button>
              </div>
            ) : (
              <div className="navbar-auth">
                <Link to="/auth?mode=login" className="btn btn-ghost btn-small">
                  Log in
                </Link>
                <Link to="/auth?mode=signup" className="btn btn-dark btn-small">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

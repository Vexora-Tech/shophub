import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./Components/Navbar";
import CartDrawer from "./Components/CartDrawer";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Checkout from "./pages/Checkout";
import AuthProvider from "./context/AuthContext";
import CartProvider, { useCart } from "./context/CartContext";
import { BagIcon, CheckIcon } from "./Components/icons";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

function Toast() {
  const { toast, openCart } = useCart();
  if (!toast) return null;
  return (
    <div className="toast" role="status">
      <span className="toast-check">
        <CheckIcon size={15} />
      </span>
      <span>{toast}</span>
      <button type="button" className="toast-action" onClick={openCart}>
        View cart
      </button>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand brand-footer" aria-label="ShopHub home">
            <span className="brand-mark">
              <BagIcon size={21} />
            </span>
            <span className="brand-name">
              Shop<em>Hub</em>
            </span>
          </Link>
          <p>
            A demo e-commerce storefront for tech &amp; desk essentials —
            built with React, React Router, Context API and React Hook Form.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <a href="/#shop">Shop the collection</a>
          <Link to="/checkout">Checkout (demo)</Link>
        </nav>
        <nav className="footer-links" aria-label="Account">
          <h3>Account</h3>
          <Link to="/auth?mode=login">Log in</Link>
          <Link to="/auth?mode=signup">Sign up</Link>
        </nav>
        <div className="footer-note">
          <h3>Honest demo</h3>
          <p>
            Products, prices and checkout are illustrative. Carts and accounts
            live only in your browser — no orders are placed and no payments
            are taken.
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ShopHub — portfolio demo</span>
        <span>Product photos via Unsplash</span>
      </div>
    </footer>
  );
}

function NotFound() {
  return (
    <main className="page container">
      <div className="empty-state">
        <p className="eyebrow">404</p>
        <h1>This page wandered off the shelf</h1>
        <p>The page you are looking for does not exist in this demo storefront.</p>
        <Link to="/" className="btn btn-primary btn-large">
          Back to home
        </Link>
      </div>
    </main>
  );
}

function App() {
  return (
    <div className="app">
      <AuthProvider>
        <CartProvider>
          <ScrollManager />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
          <CartDrawer />
          <Toast />
        </CartProvider>
      </AuthProvider>
    </div>
  );
}

export default App;

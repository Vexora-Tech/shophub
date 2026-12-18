import { useMemo, useState } from "react";
import ProductCard from "../Components/ProductCard";
import QuickView from "../Components/QuickView";
import { formatPrice, getCategories, getProductById, getProducts } from "../data/product";
import { useCart } from "../context/CartContext";
import { ArrowRightIcon, CartIcon, CheckIcon, LockIcon, PlusIcon, SearchIcon, SparkIcon } from "../Components/icons";

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

export default function Home() {
  const products = getProducts();
  const categories = getCategories();
  const { addToCart } = useCart();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [quickView, setQuickView] = useState(null);

  const heroMain = getProductById(1);
  const heroWatch = getProductById(2);
  const heroKeyboard = getProductById(4);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const inCategory = category === "All" || product.category === category;
      const matches =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);
      return inCategory && matches;
    });
    switch (sort) {
      case "price-asc":
        return [...filtered].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...filtered].sort((a, b) => b.price - a.price);
      case "name":
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return filtered;
    }
  }, [products, category, query, sort]);

  return (
    <main>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-pill">
              <SparkIcon size={15} /> Curated tech &amp; desk essentials
            </p>
            <h1 className="hero-title">
              Gear that earns its place on your <em>desk.</em>
            </h1>
            <p className="hero-subtitle">
              Eight carefully picked essentials for work, calls and everything
              in between — browse the collection, build a cart, and see the
              storefront flow end to end.
            </p>
            <div className="hero-actions">
              <a href="#shop" className="btn btn-primary btn-large">
                Shop the collection <ArrowRightIcon size={18} />
              </a>
              <a href="#how-it-works" className="btn btn-outline btn-large">
                How this demo works
              </a>
            </div>
            <ul className="hero-points">
              <li>
                <CheckIcon size={15} /> {products.length} products, {categories.length - 1} categories
              </li>
              <li>
                <CheckIcon size={15} /> Cart saved in your browser
              </li>
              <li>
                <CheckIcon size={15} /> Search, filter &amp; sort
              </li>
            </ul>
          </div>

          <div className="hero-visual" aria-label="Featured products">
            <div className="hero-card hero-card-main">
              <img src={heroMain.image} alt={heroMain.name} />
              <div className="hero-card-caption">
                <div>
                  <p className="hero-card-name">{heroMain.name}</p>
                  <p className="hero-card-meta">Noise cancellation · 30-hour battery</p>
                </div>
                <p className="hero-card-price">{formatPrice(heroMain.price)}</p>
              </div>
              <button
                type="button"
                className="hero-add"
                onClick={() => addToCart(heroMain.id)}
                aria-label={`Add ${heroMain.name} to cart`}
              >
                <PlusIcon size={18} />
              </button>
            </div>

            <div className="hero-card hero-card-float hero-card-watch">
              <img src={heroWatch.image} alt={heroWatch.name} />
              <div>
                <p className="hero-card-name">{heroWatch.name}</p>
                <p className="hero-card-price">{formatPrice(heroWatch.price)}</p>
              </div>
              <button
                type="button"
                className="hero-add hero-add-small"
                onClick={() => addToCart(heroWatch.id)}
                aria-label={`Add ${heroWatch.name} to cart`}
              >
                <PlusIcon size={15} />
              </button>
            </div>

            <div className="hero-card hero-card-float hero-card-keyboard">
              <img src={heroKeyboard.image} alt={heroKeyboard.name} />
              <div>
                <p className="hero-card-name">{heroKeyboard.name}</p>
                <p className="hero-card-price">{formatPrice(heroKeyboard.price)}</p>
              </div>
              <button
                type="button"
                className="hero-add hero-add-small"
                onClick={() => addToCart(heroKeyboard.id)}
                aria-label={`Add ${heroKeyboard.name} to cart`}
              >
                <PlusIcon size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Shop ---------- */}
      <section className="shop container" id="shop">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The collection</p>
            <h2>Shop all essentials</h2>
          </div>
          <p className="section-heading-note">
            Showing {visible.length} of {products.length} products
            {category !== "All" ? ` in ${category}` : ""}
            {query.trim() ? ` matching “${query.trim()}”` : ""}
          </p>
        </div>

        <div className="toolbar">
          <div className="category-pills" role="tablist" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={`category-pill${category === item ? " is-active" : ""}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="toolbar-controls">
            <label className="search-field">
              <SearchIcon size={17} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                aria-label="Search products"
              />
            </label>
            <label className="sort-field">
              <span>Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="product-grid">
            {visible.map((product) => (
              <ProductCard product={product} key={product.id} onQuickView={setQuickView} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No products match that search</h3>
            <p>Try a different keyword, or clear the filters to see the full collection.</p>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Clear search &amp; filters
            </button>
          </div>
        )}
      </section>

      {/* ---------- How it works ---------- */}
      <section className="how container" id="how-it-works">
        <div className="how-panel">
          <div className="how-copy">
            <p className="eyebrow eyebrow-light">Under the hood</p>
            <h2>A small storefront, built properly.</h2>
            <p>
              ShopHub is a front-end demo: routing with React Router, shared
              cart and auth state with the Context API, and validated forms
              with React Hook Form. Checkout is an honest placeholder — no
              payments are processed.
            </p>
            <a href="#shop" className="btn btn-light">
              Back to the collection <ArrowRightIcon size={17} />
            </a>
          </div>
          <ul className="how-list">
            <li>
              <span className="how-icon"><CartIcon size={20} /></span>
              <div>
                <h3>Real local cart</h3>
                <p>Add, adjust quantities and remove items — the cart persists in localStorage.</p>
              </div>
            </li>
            <li>
              <span className="how-icon"><LockIcon size={20} /></span>
              <div>
                <h3>Demo auth</h3>
                <p>Sign up and log in with form validation. Accounts never leave your browser.</p>
              </div>
            </li>
            <li>
              <span className="how-icon"><SearchIcon size={20} /></span>
              <div>
                <h3>Search, filter, sort</h3>
                <p>Find products by name or category and order them by price — all client-side.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </main>
  );
}

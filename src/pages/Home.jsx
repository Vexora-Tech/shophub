import ProductCard from "../Components/ProductCard";
import { getProducts } from "../data/product";


export default function Home() {
  const product = getProducts();
  return (
    <div className="page">
      <div className="home-hero">
        <h1 className="hero-title">Welcome To ShopHup</h1>
        <p className="home-subtitle">
          Discover amazing products at great prices.
        </p>
      </div>
      <div className="container">
        <h2 className="page-title">Our products</h2>
        <div className="product-grid">
          {product.map((item) => (
            <ProductCard product={item} key={item.id} />
          ))}
        </div>
      </div>
    </div>
  );
}

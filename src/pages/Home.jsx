import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

function Home({ onAdd, setPage }) {
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Shop Smart, Live Easy</h1>
        <p>
          Best products, best prices — headphones, shoes,
          watches aur bohat kuch, sab ek hi jagah.
        </p>
        <button
          className="hero-btn"
          onClick={() => setPage("products")}
        >
          Shop Now
        </button>
      </section>

      {/* Categories */}
      <section className="section">
        <h2>Categories</h2>
        <div className="category-row">
          {categories
            .filter((cat) => cat !== "All")
            .map((cat) => (
              <div key={cat} className="category-card">
                <h3>{cat}</h3>
                <p>
                  {
                    products.filter((p) => p.category === cat)
                      .length
                  }{" "}
                  products
                </p>
              </div>
            ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <h2>Featured Products</h2>
        <div className="grid">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
            />
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="section benefits">
        <div>
          <h3>🚚 Fast Delivery</h3>
          <p>2-3 din me order aap ke ghar</p>
        </div>
        <div>
          <h3>💵 Cash on Delivery</h3>
          <p>Pehle product, phir payment</p>
        </div>
        <div>
          <h3>↩️ Easy Return</h3>
          <p>7 din me asaan return</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
import { useState } from "react";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

function Products({ onAdd }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  let list = products.filter((p) => {
    const matchSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchCategory =
      category === "All" || p.category === category;
    return matchSearch && matchCategory;
  });

  if (sort === "low") {
    list = [...list].sort((a, b) => a.price - b.price);
  }
  if (sort === "high") {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  return (
    <div className="section">
      <h2>All Products</h2>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="category-row">
        {categories.map((cat) => (
          <button
            key={cat}
            className={category === cat ? "chip active" : "chip"}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="empty">No product found 😔</p>
      ) : (
        <div className="grid">
          {list.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
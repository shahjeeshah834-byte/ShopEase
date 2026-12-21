import { useState } from "react";

function ProductCard({ product, onAdd }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <button
        className="heart"
        onClick={() => setLiked(!liked)}
      >
        {liked ? "❤️" : "🤍"}
      </button>

      <div className="card-body">
        <span className="category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="rating">⭐ {product.rating}</p>
        <p className="price">
          Rs. {product.price.toLocaleString()}
        </p>
        <button
          className="add-btn"
          onClick={() => onAdd(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
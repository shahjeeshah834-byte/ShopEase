function Navbar({ page, setPage, cartCount }) {
  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => setPage("home")}>
        Shop<span>Ease</span>
      </h2>

      <div className="nav-links">
        <button
          className={page === "home" ? "active" : ""}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={page === "products" ? "active" : ""}
          onClick={() => setPage("products")}
        >
          Products
        </button>
        <button
          className={page === "contact" ? "active" : ""}
          onClick={() => setPage("contact")}
        >
          Contact
        </button>
        <button
          className={page === "cart" ? "active cart-btn" : "cart-btn"}
          onClick={() => setPage("cart")}
        >
          🛒 Cart
          {cartCount > 0 && (
            <span className="badge">{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
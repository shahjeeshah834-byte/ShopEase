function Footer({ setPage }) {
  return (
    <footer className="footer">
      <h3>ShopEase</h3>
      <p>Shop Smart, Live Easy</p>

      <div className="footer-links">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("cart")}>Cart</button>
        <button onClick={() => setPage("contact")}>Contact</button>
      </div>

      <p className="copy">
        © 2026 ShopEase — React Mid-Term Project
      </p>
    </footer>
  );
}

export default Footer;
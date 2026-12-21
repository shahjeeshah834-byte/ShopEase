import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import useCart from "./hooks/useCart";

function App() {
  const [page, setPage] = useState("home");
  const { cart, setCart, addToCart, cartCount } = useCart();

  return (
    <div>
      <Navbar
        page={page}
        setPage={setPage}
        cartCount={cartCount}
      />

      {page === "home" && (
        <Home onAdd={addToCart} setPage={setPage} />
      )}
      {page === "products" && (
        <Products onAdd={addToCart} />
      )}
      {page === "cart" && (
        <Cart cart={cart} setCart={setCart} setPage={setPage} />
      )}
      {page === "contact" && <Contact />}

      <Footer setPage={setPage} />
    </div>
  );
}

export default App;
import { useState } from "react";

function useCart() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    const found = cart.find((item) => item.id === product.id);

    if (found) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }

  const cartCount = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return { cart, setCart, addToCart, cartCount };
}

export default useCart;
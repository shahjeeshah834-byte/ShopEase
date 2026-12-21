import { useState } from "react";

function Cart({ cart, setCart, setPage }) {
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState(false);
  const [ordered, setOrdered] = useState(false);

  function changeQty(id, amount) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const delivery = subtotal > 0 ? 250 : 0;
  const discount = applied ? subtotal * 0.1 : 0;
  const total = subtotal + delivery - discount;

  function checkout() {
    setOrdered(true);
    setCart([]);
    setApplied(false);
    setPromo("");
  }

  if (ordered) {
    return (
      <div className="section center">
        <h2>🎉 Order Placed!</h2>
        <p>Shukriya! Aap ka order 2-3 din me mil jayega.</p>
        <button
          className="hero-btn"
          onClick={() => setPage("products")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="section center">
        <h2>🛒 Cart is Empty</h2>
        <p>Pehle kuch products add karo.</p>
        <button
          className="hero-btn"
          onClick={() => setPage("products")}
        >
          Go to Products
        </button>
      </div>
    );
  }

  return (
    <div className="section">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div className="cart-info">
            <h3>{item.name}</h3>
            <p>Rs. {item.price.toLocaleString()}</p>
          </div>

          <div className="qty">
            <button onClick={() => changeQty(item.id, -1)}>
              −
            </button>
            <span>{item.qty}</span>
            <button onClick={() => changeQty(item.id, 1)}>
              +
            </button>
          </div>

          <p className="item-total">
            Rs. {(item.price * item.qty).toLocaleString()}
          </p>

          <button
            className="remove"
            onClick={() => removeItem(item.id)}
          >
            🗑️
          </button>
        </div>
      ))}

      <div className="promo">
        <input
          type="text"
          placeholder="Promo code (EASE10)"
          value={promo}
          onChange={(e) => setPromo(e.target.value)}
        />
        <button
          onClick={() =>
            setApplied(promo.toUpperCase() === "EASE10")
          }
        >
          Apply
        </button>
        {applied && <span>✅ 10% discount lag gaya</span>}
      </div>

      <div className="summary">
        <p>
          Subtotal <span>Rs. {subtotal.toLocaleString()}</span>
        </p>
        <p>
          Delivery <span>Rs. {delivery}</span>
        </p>
        <p>
          Discount <span>- Rs. {discount.toLocaleString()}</span>
        </p>
        <h3>
          Total <span>Rs. {total.toLocaleString()}</span>
        </h3>
        <button className="hero-btn" onClick={checkout}>
          Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
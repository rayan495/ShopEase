import React, { useEffect, useState } from "react";
import CartItem from "../components/CartItem";
import { getCart, removeFromCart, placeOrder } from "../services/api";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await getCart();
        setCartItems(data);
      } catch (error) {
        setMessage(error.message);
      }
    };

    loadCart();
  }, []);

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      setCartItems(cartItems.filter((item) => item._id !== productId));
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handlePlaceOrder = async () => {
    try {
      await placeOrder();
      setCartItems([]);
      setMessage("Order placed successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "800px",
        margin: "0 auto",
        backgroundColor: "#e0f0ff",
        borderRadius: "12px",
        border: "2px solid #f4b400",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{ color: "#0b3c91", textAlign: "center", marginBottom: "20px" }}
      >
        Your Cart
      </h2>
      {message && (
        <p
          style={{
            color: "#0b3c91",
            fontWeight: "bold",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          {message}
        </p>
      )}
      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is empty.</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div
              key={item._id}
              style={{
                marginBottom: "15px",
                borderBottom: "1px solid #ccc",
                paddingBottom: "10px",
              }}
            >
              <CartItem key={item._id} item={item} onRemove={handleRemove} />
            </div>
          ))}
          <h3
            style={{ color: "#0b3c91", textAlign: "right", marginTop: "20px" }}
          >
            Total: ${total.toFixed(2)}
          </h3>
          <button
            onClick={handlePlaceOrder}
            style={{
              display: "block",
              backgroundColor: "#f4b400",
              color: "#fff",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              marginTop: "20px",
              width: "100%",
              transition: "background-color 0.2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#e0a800")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#f4b400")
            }
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;

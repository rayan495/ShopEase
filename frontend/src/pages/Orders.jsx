import React, { useEffect, useState } from "react";
import OrderItem from "../components/OrderItem";
import { getOrders } from "../services/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (error) {
        setMessage(error.message);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "900px",
        margin: "40px auto",
        backgroundColor: "#e0f0ff",
        borderRadius: "12px",
        border: "2px solid #f4b400",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{ color: "#0b3c91", marginBottom: "20px", textAlign: "center" }}
      >
        My Orders
      </h2>
      {message && (
        <p
          style={{
            color: "green",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "15px",
          }}
        >
          {message}
        </p>
      )}

      {orders.length === 0 ? (
        <p
          style={{ textAlign: "center", color: "#0b3c91", fontWeight: "bold" }}
        >
          You have no orders yet.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {orders.map((order) => (
            <OrderItem
              key={order._id}
              order={order}
              style={{
                border: "1px solid #f4b400",
                borderRadius: "8px",
                padding: "15px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
export default Orders;

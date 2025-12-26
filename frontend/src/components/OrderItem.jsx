import React from "react";

const OrderItem = ({ order }) => {
  const total = order.items.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <div
      style={{
        border: "2px solid #f4b400", 
        borderRadius: "12px",
        padding: "15px",
        marginBottom: "20px",
        backgroundColor: "#e0f0ff", 
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "transform 0.2s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
        Date: {new Date(order.createdAt).toLocaleString()}
      </p>
      <div style={{ marginBottom: "10px" }}>
        {order.items.map((item) => (
          <div
            key={item.productId}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "6px",
              padding: "6px",
              backgroundColor: "#fff",
              borderRadius: "6px",
            }}
          >
            <span style={{ fontWeight: "500" }}>
              {item.product?.title || "Product not found"}
            </span>
            <span>
              {item.quantity} × ${item.product?.price || 0} = $
              {item.quantity * (item.product?.price || 0)}
            </span>
          </div>
        ))}
      </div>
      <h4
        style={{
          textAlign: "right",
          color: "#0b3c91", 
          fontWeight: "bold",
        }}
      >
        Total: ${total.toFixed(2)}
      </h4>
    </div>
  );
};

export default OrderItem;

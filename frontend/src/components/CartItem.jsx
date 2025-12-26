import React from "react";

const CartItem = ({ item, onRemove }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        marginBottom: "14px",
        padding: "12px",
        borderRadius: "10px",
        backgroundColor: "#f0f6ff", 
        border: "1px solid #d6e4ff",
      }}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        style={{
          width: "90px",
          height: "90px",
          objectFit: "cover",
          borderRadius: "8px",
          border: "1px solid #ddd",
        }}
      />
      <div style={{ flexGrow: 1 }}>
        <h4
          style={{
            margin: "0 0 6px",
            color: "#0b3c91", 
          }}
        >
          {item.title}
        </h4>
        <p style={{ margin: 0, fontSize: "14px" }}>
          <span style={{ color: "#f4b400", fontWeight: "bold" }}>
            ${item.price}
          </span>{" "}
          × {item.quantity} ={" "}
          <strong style={{ color: "#0b3c91" }}>
            ${(item.price * item.quantity).toFixed(2)}
          </strong>
        </p>
      </div>
      <button
        onClick={() => onRemove(item._id)}
        style={{
          backgroundColor: "#f4b400", 
          color: "#1a1a1a",
          border: "none",
          borderRadius: "6px",
          padding: "6px 10px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;

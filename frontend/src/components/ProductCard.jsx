import React from "react";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div
      style={{
        border: "2px solid #f4b400", 
        borderRadius: "12px",
        padding: "10px",
        backgroundColor: "#e0f0ff", 
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          width: "100%",
          height: "120px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fff",
          borderRadius: "8px",
          marginBottom: "8px",
        }}
      >
        <img
          src={product.imageUrl}
          alt={product.title}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
      <h3
        style={{
          fontSize: "14px",
          margin: "4px 0",
          textAlign: "center",
          color: "#0b3c91", 
        }}
      >
        {product.title}
      </h3>
      <p
        style={{
          fontWeight: "bold",
          margin: "2px 0",
          color: "#f4b400", 
        }}
      >
        ${product.price}
      </p>
      <button
        style={{
          width: "100%",
          fontSize: "13px",
          padding: "6px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#0b3c91", 
          color: "#fff",
          cursor: "pointer",
        }}
        onClick={() => onAddToCart(product._id)}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

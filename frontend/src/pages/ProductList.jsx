import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts, addToCart } from "../services/api";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setMessage(error.message);
      }
    };

    loadProducts();
  }, []);

  const handleAddToCart = async (id) => {
    try {
      await addToCart(id);
      setMessage("Product added to cart!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1200px",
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
        Products
      </h2>
      {message && (
        <p
          style={{
            color: "green",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          {message}
        </p>
      )}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;

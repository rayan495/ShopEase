import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch("http://localhost:5000/admin/products", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (!res.ok) {
          setMessage(data.message || "Failed to fetch product");
        } else {
          const product = data.find((p) => p._id === id);
          if (!product) {
            setMessage("Product not found");
          } else {
            setTitle(product.title);
            setPrice(product.price);
            setDescription(product.description);
            setImageUrl(product.imageUrl);
            setQuantity(product.quantity);
          }
        }
      } catch (err) {
        console.error(err);
        setMessage("Failed to fetch product");
      }
    };

    fetchProduct();
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:5000/admin/product/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          price: parseFloat(price),
          description,
          imageUrl,
          quantity: parseInt(quantity),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Failed to update product");
      } else {
        setMessage("Product updated successfully!");
        setTimeout(() => navigate("/admin/products"), 1500);
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to update product");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "500px",
        margin: "0 auto",
        backgroundColor: "#e0f0ff",
        border: "2px solid #f4b400",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#0b3c91",
          marginBottom: "20px",
        }}
      >
        Edit Product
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
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        <label style={{ fontWeight: "bold" }}>Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <label style={{ fontWeight: "bold" }}>Price:</label>
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <label style={{ fontWeight: "bold" }}>Description:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            resize: "vertical",
          }}
        ></textarea>

        <label style={{ fontWeight: "bold" }}>Image URL:</label>
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <label style={{ fontWeight: "bold" }}>Quantity:</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            backgroundColor: "#f4b400",
            color: "#fff",
            fontWeight: "bold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "10px",
            transition: "background-color 0.2s",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = "#e0a800")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = "#f4b400")
          }
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProduct;

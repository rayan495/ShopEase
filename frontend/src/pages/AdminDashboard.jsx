import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/admin/products", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          setMessage(data.message || "Failed to fetch products");
        } else {
          setProducts(data);
        }
      } catch (err) {
        console.error(err);
        setMessage("Failed to fetch products");
      }
    };

    fetchProducts();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      const res = await fetch(`http://localhost:5000/admin/product/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Failed to delete product");
      } else {
        setMessage("Product deleted successfully");
        setProducts(products.filter((product) => product._id !== id));
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete product");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "900px",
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
        Admin - Product List
      </h2>
      <button
        onClick={() => navigate("/admin/add-product")}
        style={{
          backgroundColor: "#f4b400",
          color: "#fff",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
          marginBottom: "20px",
          transition: "background-color 0.2s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#e0a800")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#f4b400")}
      >
        Add New Product
      </button>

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

      {products.length === 0 ? (
        <p style={{ textAlign: "center" }}>No products available.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "#fff",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <thead style={{ backgroundColor: "#0b3c91", color: "#fff" }}>
            <tr>
              <th style={{ padding: "10px" }}>Title</th>
              <th style={{ padding: "10px" }}>Price</th>
              <th style={{ padding: "10px" }}>Quantity</th>
              <th style={{ padding: "10px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product._id}
                style={{ textAlign: "center", borderBottom: "1px solid #ccc" }}
              >
                <td style={{ padding: "8px" }}>{product.title}</td>
                <td style={{ padding: "8px" }}>${product.price}</td>
                <td style={{ padding: "8px" }}>{product.quantity}</td>
                <td
                  style={{
                    padding: "8px",
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() =>
                      navigate(`/admin/edit-product/${product._id}`)
                    }
                    style={{
                      backgroundColor: "#0b3c91",
                      color: "#fff",
                      border: "none",
                      padding: "5px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      transition: "background-color 0.2s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = "#092c6a")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = "#0b3c91")
                    }
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    style={{
                      backgroundColor: "#f44336",
                      color: "#fff",
                      border: "none",
                      padding: "5px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      transition: "background-color 0.2s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = "#d32f2f")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f44336")
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;

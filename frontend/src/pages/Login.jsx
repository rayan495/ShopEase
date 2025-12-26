import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser(formData);

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      navigate("/products");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "80px auto",
        padding: "30px",
        borderRadius: "12px",
        backgroundColor: "#e0f0ff",
        border: "2px solid #f4b400",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h2 style={{ color: "#0b3c91", marginBottom: "20px" }}>Login</h2>
      {message && (
        <p
          style={{
            color: "red",
            fontWeight: "bold",
            marginBottom: "15px",
          }}
        >
          {message}
        </p>
      )}
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "14px",
          }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "14px",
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
            transition: "background-color 0.2s",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = "#e0a800")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = "#f4b400")
          }
        >
          Login
        </button>
      </form>

      <p style={{ marginTop: "20px", fontSize: "14px" }}>
        Don’t have an account?{" "}
        <button
          onClick={() => navigate("/signup")}
          style={{
            background: "none",
            border: "none",
            color: "#0b3c91",
            fontWeight: "bold",
            cursor: "pointer",
            textDecoration: "underline",
            padding: 0,
          }}
        >
          Signup
        </button>
      </p>
    </div>
  );
};

export default Login;

import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const linkStyle = {
    marginRight: "15px",
    textDecoration: "none",
    color: "#0b3c91", 
    fontWeight: "bold",
    padding: "6px 10px",
    borderRadius: "6px",
    transition: "all 0.2s ease",
  };

  const hoverStyle = {
    backgroundColor: "#f4b400", 
    color: "#1a1a1a",
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        padding: "12px 20px",
        backgroundColor: "#e0f0ff", 
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        borderRadius: "8px",
        gap: "8px",
      }}
    >
      <Link
        to="/products"
        style={linkStyle}
        onMouseOver={(e) =>
          (e.currentTarget.style.backgroundColor = hoverStyle.backgroundColor)
        }
        onMouseOut={(e) =>
          (e.currentTarget.style.backgroundColor = "transparent")
        }
      >
        Products
      </Link>

      {token && userRole === "user" && (
        <>
          <Link
            to="/cart"
            style={linkStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor =
                hoverStyle.backgroundColor)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            Cart
          </Link>
          <Link
            to="/orders"
            style={linkStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor =
                hoverStyle.backgroundColor)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            Orders
          </Link>
        </>
      )}

      {token && userRole === "admin" && (
        <>
          <Link
            to="/admin/dashboard"
            style={linkStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor =
                hoverStyle.backgroundColor)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            Admin Dashboard
          </Link>
          <Link
            to="/admin/add-product"
            style={linkStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor =
                hoverStyle.backgroundColor)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            Add Product
          </Link>
        </>
      )}

      {!token ? (
        <>
          <Link
            to="/login"
            style={linkStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor =
                hoverStyle.backgroundColor)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            Login
          </Link>
          <Link
            to="/signup"
            style={linkStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor =
                hoverStyle.backgroundColor)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            Signup
          </Link>
        </>
      ) : (
        <button
          onClick={handleLogout}
          style={{
            marginLeft: "auto",
            backgroundColor: "#f4b400",
            color: "#1a1a1a",
            fontWeight: "bold",
            padding: "6px 12px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = "#f1a500")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = "#f4b400")
          }
        >
          Logout
        </button>
      )}
    </nav>
  );
};

export default Navbar;

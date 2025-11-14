import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg shadow-lg px-4 py-3"
      style={{
        background: "linear-gradient(90deg, #4f46e5, #6d28d9, #7c3aed)",
        borderBottomLeftRadius: "0px",
        borderBottomRightRadius: "0px",
      }}
    >
      <div className="container-fluid">

        {/* Brand Logo */}
        <Link
          className="navbar-brand fw-bold fs-3 text-white"
          to="/"
          style={{ transition: "0.3s" }}
        >
          <span className="px-2 py-1 rounded" style={{
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(4px)"
          }}>
            ReactSocial
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-3">

            {currentUser ? (
              <>
                {/* Animated Links */}
                <li className="nav-item">
                  <Link
                    className="nav-link text-white fw-semibold"
                    to="/"
                    style={{ transition: "0.3s" }}
                    onMouseEnter={(e) => (e.target.style.opacity = "0.6")}
                    onMouseLeave={(e) => (e.target.style.opacity = "1")}
                  >
                    Home
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link text-white fw-semibold"
                    to="/create"
                    style={{ transition: "0.3s" }}
                    onMouseEnter={(e) => (e.target.style.opacity = "0.6")}
                    onMouseLeave={(e) => (e.target.style.opacity = "1")}
                  >
                    Create
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link text-white fw-semibold"
                    to="/profile"
                    style={{ transition: "0.3s" }}
                    onMouseEnter={(e) => (e.target.style.opacity = "0.6")}
                    onMouseLeave={(e) => (e.target.style.opacity = "1")}
                  >
                    Profile
                  </Link>
                </li>

                {/* Animated Logout Button */}
                <li className="nav-item">
                  <button
                    className="btn btn-light btn-sm fw-bold px-3 py-1"
                    style={{
                      transition: "0.3s",
                      borderRadius: "20px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.1)";
                      e.target.style.background = "#ff4d4d";
                      e.target.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.background = "white";
                      e.target.style.color = "black";
                    }}
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link
                    className="btn btn-light btn-sm"
                    style={{
                      borderRadius: "20px",
                      transition: "0.3s",
                      fontWeight: "600",
                      boxShadow: "0 3px 10px rgba(255,255,255,0.4)",
                    }}
                    onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
                    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                    to="/login"
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="btn btn-outline-light btn-sm"
                    style={{
                      borderRadius: "20px",
                      transition: "0.3s",
                      fontWeight: "600",
                      borderWidth: "2px",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "white";
                      e.target.style.color = "#6d28d9";
                      e.target.style.transform = "scale(1.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "transparent";
                      e.target.style.color = "white";
                      e.target.style.transform = "scale(1)";
                    }}
                    to="/signup"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

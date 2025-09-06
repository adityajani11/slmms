// client/src/pages/auth/AdminLogin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../assets/logo.jpg";
import { login } from "../../../server/controllers/authController";

const AdminLogin = ({ setIsLoggedIn }) => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await login();

      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", "admin");
        setIsLoggedIn(true);
        navigate("/admin/dashboard");
      } else {
        setError("Invalid response from server.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Left Side - Welcome Message */}
        <div
          className="col-12 col-md-8 d-none d-md-flex flex-column justify-content-center align-items-center"
          style={{
            background: "linear-gradient(to right, #6366f1, #3b82f6)",
            color: "#fff",
          }}
        >
          <h1 className="display-5 fw-bold mb-3 text-center">
            Welcome to SLMMS
          </h1>
          <p className="lead w-75 text-center">
            Manage learning material, create MCQs, and generate smart papers
            with ease.
          </p>
        </div>

        {/* Right Side - Login */}
        <div className="col-12 col-md-4 d-flex flex-column justify-content-center bg-white p-4">
          <div className="text-center mb-3">
            <img src={logo} alt="SLMMS Logo" width="90" height="90" />
          </div>
          <h2 className="text-center mb-4 text-muted fw-bold">Admin Login</h2>

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="mb-3 d-flex align-items-center">
              <i className="fa fa-user fa-lg me-3 text-muted"></i>
              <input
                type="text"
                name="username"
                className="form-control form-control-lg"
                placeholder="Enter username"
                value={credentials.username}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}
            <div className="mb-3 d-flex align-items-center">
              <i className="fa fa-lock fa-lg me-3 text-muted"></i>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control form-control-lg"
                placeholder="Enter password"
                value={credentials.password}
                onChange={handleChange}
                required
              />
              <span
                className="ms-3"
                style={{
                  cursor: "pointer",
                  fontSize: "1.2rem",
                  color: "#6c757d",
                }}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <i className="fa fa-eye-slash"></i>
                ) : (
                  <i className="fa fa-eye"></i>
                )}
              </span>
            </div>

            {/* Error Message */}
            {error && (
              <div className="alert alert-danger py-2 d-flex align-items-center">
                <i className="fa fa-exclamation-triangle me-2"></i> {error}
              </div>
            )}

            {/* Submit Button */}
            <div className="d-grid mt-3">
              <button className="btn btn-primary" disabled={loading}>
                {loading ? (
                  <span>
                    <i className="fa fa-spinner fa-spin me-2"></i> Logging in...
                  </span>
                ) : (
                  <span>
                    <i className="fa fa-sign-in-alt me-2"></i> Login
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

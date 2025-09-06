import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Swal from "sweetalert2";
import logo from "../assets/logo-trans.png";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  // Role-specific messages
  const messages = {
    admin: "Welcome back, Admin! Manage users and settings easily.",
    staff: "Welcome, Staff! Access tools and resources for teaching.",
    student: "Hey Student! Get ready to learn and practice effectively.",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(username, password, role);
      Swal.fire("Success", `Logged in as ${role}`, "success");
      nav("/admin/dashboard");
    } catch (err) {
      Swal.fire(
        "Error",
        err?.response?.data?.message || "Login failed",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Gradient Section (70%) - hidden on mobile */}
      <div className="hidden lg:flex flex-[6] bg-gradient-to-br from-blue-500 to-purple-600 items-center justify-center p-8 text-white">
        <h1 className="text-3xl font-bold max-w-md text-center">
          {messages[role]}
        </h1>
      </div>

      {/* Right Form Section (30%) */}
      <div className="flex-[4] w-full flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md bg-white p-8 rounded shadow">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="h-20 w-28 rounded-full flex items-center justify-center">
              <img src={logo} alt="Logo" />
            </div>
          </div>

          <h2 className="text-xl font-semibold mb-6 text-center">Login</h2>

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-blue-400"
            />

            {/* Password */}
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              type="password"
              className="w-full p-2 mb-3 border rounded focus:ring-2 focus:ring-blue-400"
            />

            {/* Role Selection */}
            <div className="mb-4 flex justify-center gap-6">
              {["admin", "staff", "student"].map((r) => (
                <label key={r} className="flex items-center gap-2">
                  <input
                    type="radio"
                    value={r}
                    checked={role === r}
                    onChange={(e) => setRole(e.target.value)}
                  />
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </label>
              ))}
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              className={`w-full p-2 rounded transition 
              ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

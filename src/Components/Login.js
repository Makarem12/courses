import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
import loginPic from "../assets/loginPic.png";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Login successful!");
        setIsSuccess(true);

        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("role", data.role);  // Save role

        // Navigate based on role
        setTimeout(() => {
          if (data.role === "admin") {
            navigate("/admin-dashboard");
          } else if (data.role === "trainer") {
            navigate("/trainer-dashboard");
          } else {
            navigate("/"); // Default user or other role
          }
        }, 1500);
      } else {
        setMessage(data.message || "Login failed.");
        setIsSuccess(false);
      }
    } catch (err) {
      console.error("Login error:", err);
      setMessage("Server error.");
      setIsSuccess(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login">
        <form onSubmit={handleSubmit}>
          <h1>
            <span style={{ color: "#2e4878" }}>Log In</span>
          </h1>

          {message && (
            <p style={{ color: isSuccess ? "green" : "red" }}>{message}</p>
          )}

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
          </div>

          <button type="submit">Login</button>
        </form>
      </div>

      <div className="login-image">
        <img src={loginPic} alt="Login visual" />
      </div>
    </div>
  );
}

export default Login;

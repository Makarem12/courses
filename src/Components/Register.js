import React, { useState } from "react";
import "./register.css";
import { Link } from "react-router-dom";
import loginPic from "../assets/loginPic.png"; // Assuming image exists

function Register() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Registered successfully!");
        setFormData({ email: "", password: "", confirmPassword: "" });
      } else {
        setMessage(data.message || "Registration failed.");
      }
    } catch (err) {
      setMessage("Server error.");
      console.error(err);
    }
  };

  return (
    <div className="register-container">
      <div className="register">
        <form onSubmit={handleSubmit}>
          <h1>
            <span style={{ color: "#2e4878" }}>Create</span>{" "}
            <span style={{ color: "orange" }}>Account</span>
          </h1>

          {message && <p style={{ color: "red" }}>{message}</p>}

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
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
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password:</label>
            <input
              type="password"
              name="confirmPassword"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <button type="submit">Create Account</button>
          <p style={{ marginTop: "15px" }}>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ color: "#2e4878", textDecoration: "underline" }}
            >
              Log In
            </Link>
          </p>
        </form>
      </div>

      <div className="register-image">
        <img src={loginPic} alt="Register Visual" />
      </div>
    </div>
  );
}

export default Register;

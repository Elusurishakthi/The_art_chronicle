import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SignUp.css";

function SignUp() {

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    // You can store user info if needed
    // localStorage.setItem("user","registered");

    alert("Registration Successful!");

    navigate("/"); // Redirect to Home page
  };

  return (
    <div className="signup-container">
      <div className="signup-overlay">
        <div className="signup-card">
          <h1>Create Account</h1>
          <p className="subtitle">Join The Art Chronicle Community</p>

          <form className="signup-form" onSubmit={handleRegister}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="password" placeholder="Create Password" required />
            <button type="submit">Register</button>
          </form>

          <p className="extra-text">
            Already have an account?{" "}
            <Link to="/login" className="login-link">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default SignUp;
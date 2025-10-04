import { Link } from "react-router-dom";
import "./Header.css";
import pic1 from "../assets/pic1.png"; 

function Header() {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={pic1} alt="Logo" className="logo" />
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/courseselector">Course selector</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/contactus">Contact Us</Link>
      </nav>
       <div className="auth-buttons">
        <Link to="/login">
        <button className="auth-btn">Log In</button>
        </Link>
         <Link to="/register">
    <button className="auth-btn">Create Account</button>
  </Link>
      </div>
    </header>
  );
}

export default Header;

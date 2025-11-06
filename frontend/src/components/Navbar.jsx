import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">🍽️ Twilling Tastes</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/book">Book</Link></li>
        <li><Link to="/order">Order</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
      </ul>
      <div className="auth-buttons">
        <Link to="/login" className="login">Login</Link>
        <Link to="/signup" className="signup">Signup</Link>
      </div>
    </nav>
  );
};

export default Navbar;

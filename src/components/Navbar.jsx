import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          My Shop
        </Link>
      </div>
      <ul className="nav-links">
        <li>
          {" "}
          <Link to="/">Home</Link>
        </li>
        <li>
          {" "}
          <Link to="/shop">Shop</Link>
        </li>
        <li>
          {" "}
          <Link to="/cart">Cart ({cartCount})</Link>
        </li>
      </ul>
    </nav>
  );
}

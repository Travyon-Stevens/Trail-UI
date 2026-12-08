import React from "react";
import "./Navbar.css";
import TrailLogo2 from "../../assets/TrailLogo2.jpg";
import { useState } from "react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav">
      <img className="navbar-logo" src={TrailLogo2} alt="Trail logo" />

      <div className="navbar-buttons">
        <button className="navbar-signin" type="button">Sign In</button>
        <button className="navbar-signup" type="button">Sign Up</button>
      </div>

    </nav>
  );
}

export default Navbar
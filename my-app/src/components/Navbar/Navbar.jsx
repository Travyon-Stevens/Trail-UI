import React from "react";
import "./Navbar.css";
import TrailLogo2 from "../../assets/TrailLogo2.jpg";
import { useState } from "react";
import { Menu } from "lucide-react"

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="nav">
      <img className="navbar-logo" src={TrailLogo2} alt="Trail logo" />

      <button className="navbar-hamburger" type="button" onClick={toggleMenu} aria-label="Toggle navigation menu">
        <Menu size={28}/>
      </button>

      <div className="navbar-buttons">
        <button className="navbar-signin" type="button">Sign In</button>
        <button className="navbar-signup" type="button">Sign Up</button>
      </div>

    </nav>
  );
}

export default Navbar
import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { BiCartAdd, BiUser } from "react-icons/bi";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <span className="logo-icon">✦</span>
            <span className="logo-text">FurniCraft</span>
          </Link>
        </div>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <ul>
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)}>
                <span>Home</span>
              </Link>
            </li>
            <li>
              <Link to="/shop" onClick={() => setMenuOpen(false)}>
                <span>Shop</span>
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setMenuOpen(false)}>
                <span>About</span>
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                <span>Contact</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="nav-icon-btn">
            <BiCartAdd className="nav-icon" />
            <span className="icon-badge">3</span>
          </Link>
          <Link to="/register" className="nav-icon-btn">
            <BiUser className="nav-icon" />
          </Link>
          <button 
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
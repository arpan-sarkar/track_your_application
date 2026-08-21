import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="brand">
          <img src="/WEB-LOGO-removebg.png" alt="Track Your Application" />
          <span>Track<span>Your</span>Application</span>
        </div>

      {/* Desktop Navbar */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="./login" onClick={() => setMenuOpen(false)}>Login</a>
        <a href="./signup" className="get-started" onClick={() => setMenuOpen(false)}>
          Get Started
        </a>
      </div>

      {/* Hamburger */}
      <button
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}

export default Navbar;
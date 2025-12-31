import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-content">
        
        {/* Logo */}
        <h2 className="logo">FOODIE</h2>

        {/* Navigation */}
        <nav className={`nav ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        {/* Actions */}
        <div className="header-actions">
          <i className="fa-solid fa-cart-shopping cart-icon"></i>

          <button className="btn booking-btn">
            Booking Now
          </button>

          {/* Menu Button */}
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;

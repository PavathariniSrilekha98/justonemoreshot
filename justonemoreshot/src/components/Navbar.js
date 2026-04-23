import { NavLink } from "react-router-dom";
import { useState } from "react";
//import "./Navbar.css";

function Navbar() {
  const [showDP, setShowDP] = useState(false);

  return (
    <>
      <nav className="nav-container">
        <div className="nav-content">
          
          {/* 🔹 BRAND */}
          <div className="brand">
            <div className="logo-wrapper">
              <img 
                src="/images/pava.webp"
                alt="logo"
                className="logo-img"
                onClick={() => setShowDP(true)}
              />
            </div>
            <h2 className="brand-title">JustOneMoreShot</h2>
          </div>

          {/* 🔹 LINKS */}
          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Home</NavLink>
            <NavLink to="/gallery" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Gallery</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Contact</NavLink>
          </div>
          
        </div>
      </nav>

      {/* 🔥 POPUP DP - Cinematic Overlay */}
      {showDP && (
        <div className="dp-overlay" onClick={() => setShowDP(false)}>
          <div className="dp-container">
            <img src="/images/pava.webp" alt="profile" className="dp-large" />
            <p className="close-hint">Click anywhere to close</p>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
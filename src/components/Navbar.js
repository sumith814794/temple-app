import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">ISKCON Temple</h1>

      <ul className="nav-links">
        <li>
          <a href="tel:08023471956">
            📞 080-2347-1956
          </a>
        </li>

        <li>
          <a href="mailto:connect@iskconbangalore.org">
            ✉️ connect@iskconbangalore.org
          </a>
        </li>

        <li>
          <a href="#donation" className="donate-btn">
            ❤️ Donations
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import paths from '../config/RouterConfig';
import './Menubar.css';

const Menubar2 = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Store name */}
      <div className="brand">🛍️ MyStore</div>

      {/* Hamburger icon */}
      <div
        className={`hamburger ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu items */}
      <ul className={`menu-bar ${open ? "open" : ""}`}>
        {paths.map((item, index) => (
          <li key={index}>
            <Link to={item.path}>{item.caption}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menubar2;
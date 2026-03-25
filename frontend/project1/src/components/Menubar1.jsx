import React, { useContext, useState, useEffect } from 'react';
import './Menubar.css';
import { useNavigate } from 'react-router-dom';
import { FaCartPlus, FaBars, FaTimes } from "react-icons/fa";
import ProductContext from '../contexts/ProductContext';

const Menubar1 = () => {
  const { totalCartItems } = useContext(ProductContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  function handleClick(value) {
    navigate(value);
    setIsOpen(false); // close menu after navigation
  }

  // ✅ Detect scroll to shrink navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="logo" onClick={() => handleClick('/')}>
        MyStore
      </div>

      {/* Hamburger toggle */}
      <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`menu-bar ${isOpen ? "open" : ""}`}>
        <li onClick={() => handleClick('/')}>Home</li>
        <li onClick={() => handleClick('/login')}>Login</li>
        <li onClick={() => handleClick('/register')}>Register</li>
        <li onClick={() => handleClick('/shop')}>Shop</li>
        <li className="parent-cart" onClick={() => handleClick('/cart')}>
          <FaCartPlus className="cart-icon" />
          <span className="cart-badge">{totalCartItems()}</span>
        </li>
      </ul>
    </nav>
  );
};

export default Menubar1;
// 
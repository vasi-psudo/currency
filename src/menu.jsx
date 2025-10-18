import React, { useState } from 'react';
import ThemeToggle from './themetoggle';
import './apk.css';

function Menu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
  };
  
 return (
 <nav className="menu">
  <div className="menu-header">
    <ThemeToggle /> {/* Left side */}
    <h2 className="menu-title">Currency Converter</h2> {/* Center */}
    <button
      className={`menu-toggle${isOpen ? ' open' : ''}`}
      onClick={toggleMenu}
    >
      {isOpen ? '✖' : '☰'}
    </button> {/* Right side */}
  </div>

  <ul className={`menu-list${isOpen ? ' open' : ''}`}>
    <li><a href="#home">Home</a></li>
    <li><a href="#converter">Converter</a></li>
  </ul>
</nav>

);

}

export default Menu;

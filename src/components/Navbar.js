import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar({ title }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          
          {/* Navigation Links */}
          <div className="navbar-links md-flex">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              About
            </NavLink>
          </div>

          {/* Search Bar */}
          <div className="navbar-search md-flex">
            <input
              type="text"
              placeholder="Search"
              className="search-input"
            />
            <button className="search-btn">
              Search
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

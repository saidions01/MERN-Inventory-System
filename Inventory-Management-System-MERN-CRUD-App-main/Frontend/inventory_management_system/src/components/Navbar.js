import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export default function Navbar({ title, onSearch, searchTerm, onClearSearch }) {
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm || '');
  const location = useLocation();
  const isProductsPage = location.pathname === '/products';

  // Debounce search to avoid excessive API calls
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (onSearch) {
        onSearch(localSearchTerm);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [localSearchTerm, onSearch]);

  // Sync with parent search term
  useEffect(() => {
    setLocalSearchTerm(searchTerm || '');
  }, [searchTerm]);

  const handleSearchChange = (e) => {
    setLocalSearchTerm(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(localSearchTerm);
    }
  };

  const handleClearSearch = () => {
    setLocalSearchTerm('');
    if (onClearSearch) {
      onClearSearch();
    }
  };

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

          {/* Search Bar - Only show on products page */}
          {isProductsPage && (
            <div className="navbar-search md-flex">
              <form onSubmit={handleSearchSubmit} className="search-form">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={localSearchTerm}
                  onChange={handleSearchChange}
                  className="search-input"
                />
                {localSearchTerm && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="search-clear-btn"
                    title="Clear search"
                  >
                    ×
                  </button>
                )}
                <button type="submit" className="search-btn">
                  Search
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
}
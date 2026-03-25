import React from 'react';
import { FaSearch } from 'react-icons/fa'; 
import './SearchBar.css';

const SearchBar = ({ handleChange }) => {
  return (
    <div className="search-container">
      <div className="search-wrapper">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search products..."
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default SearchBar;
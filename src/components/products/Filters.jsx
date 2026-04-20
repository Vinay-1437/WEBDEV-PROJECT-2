import React from 'react';
import { FiCheck } from 'react-icons/fi';
import './Filters.css';

const Filters = ({ categories, activeCategory, setActiveCategory, sortOrder, setSortOrder }) => {
  return (
    <aside className="filters-container glass-panel">
      <div className="filter-group">
        <h3 className="filter-title">Category</h3>
        <ul className="filter-list">
          <li className={`filter-item ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => setActiveCategory('all')}>
            <span className="checkbox">{activeCategory === 'all' && <FiCheck />}</span>
            All Products
          </li>
          {categories.map((cat) => (
            <li 
              key={cat} 
              className={`filter-item ${activeCategory === cat ? 'active' : ''}`} 
              onClick={() => setActiveCategory(cat)}
            >
              <span className="checkbox">{activeCategory === cat && <FiCheck />}</span>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-group">
        <h3 className="filter-title">Sort By</h3>
        <ul className="filter-list sort-list">
          {[
            { id: 'default', label: 'Recommended' },
            { id: 'price-low', label: 'Price: Low to High' },
            { id: 'price-high', label: 'Price: High to Low' },
            { id: 'rating', label: 'Highest Rated' }
          ].map((sort) => (
            <li 
              key={sort.id} 
              className={`filter-item ${sortOrder === sort.id ? 'active' : ''}`} 
              onClick={() => setSortOrder(sort.id)}
            >
              <span className="radio-btn">{sortOrder === sort.id && <div className="radio-fill" />}</span>
              {sort.label}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Filters;

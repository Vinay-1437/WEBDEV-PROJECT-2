import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/products/ProductGrid';
import Filters from '../components/products/Filters';
import './Products.css';

const Products = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'all';
  const querySearch = queryParams.get('search') || '';
  
  const { products, categories, isLoading, error, getProductsByCategory } = useProducts();
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(querySearch);
  const [sortOrder, setSortOrder] = useState('default');
  
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Re-fetch when category filter changes via UI or URL
  useEffect(() => {
    getProductsByCategory(activeCategory);
  }, [activeCategory]);

  // Handle URL change updates
  useEffect(() => {
    if (querySearch !== searchQuery) {
      setSearchQuery(querySearch);
    }
  }, [querySearch]);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(lowerSearch) || p.description.toLowerCase().includes(lowerSearch));
    }

    // Sorting
    switch (sortOrder) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      default:
        break;
    }

    return result;
  }, [products, debouncedSearch, sortOrder]);

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem' }}>
      
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h1 className="heading-xl">Our Products</h1>
        <p className="text-subtle">
          {activeCategory !== 'all' 
            ? `Exploring ${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}`
            : "Discover the best items carefully curated for you."}
        </p>
      </div>

      <div className="products-layout">
        <Filters 
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />
        
        <div className="products-main" style={{minHeight: '600px'}}>
          <div className="search-status" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="text-subtle">
              Showing {filteredAndSortedProducts.length} results
            </span>
          </div>

          {error && <div className="error-message">Error: {error}</div>}
          
          <ProductGrid products={filteredAndSortedProducts} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default Products;

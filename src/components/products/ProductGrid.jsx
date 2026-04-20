import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, isLoading }) => {
  if (isLoading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <h3 className="heading-md">No products found</h3>
        <p className="text-subtle">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="product-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '2rem'
    }}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;

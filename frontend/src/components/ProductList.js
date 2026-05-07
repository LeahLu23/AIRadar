import React from 'react';
import ProductCard from './ProductCard';

function ProductList({ products, compareSelection = [], onToggleCompare }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">暂无产品数据</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isCompareSelected={compareSelection.includes(product.id)}
          onToggleCompare={onToggleCompare}
          compareDisabled={!compareSelection.includes(product.id) && compareSelection.length >= 2}
        />
      ))}
    </div>
  );
}

export default ProductList;
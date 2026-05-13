import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../api';
import ProductList from '../components/ProductList';
import Sidebar from '../components/Sidebar';
import TrendBoard from '../components/TrendBoard';

function HomePage({ searchTerm }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [compareSelection, setCompareSelection] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/products?per_page=100`);
        setProducts(response.data.products || []);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchTerm]);

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);

    const categoryCounts = {};
    products.forEach(product => {
      categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1;
    });
    setCategories(Object.entries(categoryCounts).map(([name, count]) => ({ name, count })));
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleToggleCompare = (productId) => {
    setCompareSelection((current) => {
      if (current.includes(productId)) {
        return current.filter((id) => id !== productId);
      }
      if (current.length >= 2) {
        return current;
      }
      return [...current, productId];
    });
  };

  const startCompare = () => {
    if (compareSelection.length === 2) {
      navigate(`/compare?ids=${compareSelection.join(',')}`);
    }
  };

  const clearCompareSelection = () => {
    setCompareSelection([]);
  };

  const topProducts = [...products]
    .sort((a, b) => b.heat_score - a.heat_score)
    .slice(0, 5);

  return (
    <div className="flex">
      <Sidebar
        onCategoryChange={handleCategoryChange}
        selectedCategory={selectedCategory}
        categories={categories}
      />
      <main className="flex-1 p-6">
        <div className="flex gap-6">
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h1 className="text-3xl font-bold text-blue-400">AI 产品动态</h1>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={startCompare}
                  disabled={compareSelection.length !== 2}
                  className="rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600 transition disabled:cursor-not-allowed disabled:bg-slate-500"
                >
                  开始对比 ({compareSelection.length}/2)
                </button>
                <button
                  type="button"
                  onClick={clearCompareSelection}
                  className="rounded-full border border-blue-500/30 px-4 py-2 text-sm text-gray-200 hover:bg-blue-500/10 transition"
                >
                  清除选择
                </button>
              </div>
            </div>
            {loading ? (
              <div className="text-center py-10 text-gray-400">加载中...</div>
            ) : (
              <ProductList
                products={filteredProducts}
                compareSelection={compareSelection}
                onToggleCompare={handleToggleCompare}
              />
            )}
          </div>
          <div className="w-80">
            <TrendBoard products={topProducts} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;
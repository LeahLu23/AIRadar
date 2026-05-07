import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product, isCompareSelected = false, onToggleCompare, compareDisabled = false }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('zh-CN');
  };

  const getHeatColor = (score) => {
    if (score >= 9) return 'text-red-400';
    if (score >= 7) return 'text-orange-400';
    return 'text-yellow-400';
  };

  const isHot = product.heat_score >= 8;

  return (
    <div className="card-bg rounded-xl p-6 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 relative overflow-hidden">
      {isHot && (
        <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center">
          <span className="mr-1">🔥</span>
          热门
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-xl font-bold text-blue-300 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-block bg-blue-600/20 text-blue-400 text-sm px-3 py-1 rounded-full border border-blue-500/30">
            {product.category}
          </span>
          <div className={`flex items-center ${getHeatColor(product.heat_score)}`}>
            <span className="text-lg mr-1">🔥</span>
            <span className="font-semibold">{product.heat_score}</span>
          </div>
        </div>
      </div>

      <p className="text-gray-300 text-sm mb-4 line-clamp-3 leading-relaxed">
        {product.description}
      </p>

      {product.summary && (
        <div className="mb-4 p-3 bg-gray-800/30 rounded-lg border-l-4 border-blue-500/50">
          <p className="text-gray-200 text-sm line-clamp-2 italic">
            "{product.summary}"
          </p>
        </div>
      )}

      {product.tags && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {product.tags.split(',').slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="inline-block bg-purple-600/20 text-purple-300 text-xs px-2 py-1 rounded-full border border-purple-500/30"
              >
                {tag.trim()}
              </span>
            ))}
            {product.tags.split(',').length > 3 && (
              <span className="text-xs text-gray-500">+{product.tags.split(',').length - 3}</span>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center pt-4 border-t border-gray-700/50 gap-3">
        <span className="text-xs text-gray-500">{formatDate(product.created_at)}</span>
        <div className="flex gap-2 items-center">
          {product.source_url && (
            <a
              href={product.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
            >
              原文
            </a>
          )}
          <Link
            to={`/product/${product.id}`}
            className="inline-flex items-center text-blue-300 hover:text-blue-200 text-sm font-medium transition-colors"
          >
            查看详情
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(product.id)}
              disabled={compareDisabled}
              className={`rounded-full px-3 py-1 text-sm font-semibold transition ${isCompareSelected ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-slate-700 text-gray-200 hover:bg-slate-600'} ${compareDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isCompareSelected ? '已选择' : '对比'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
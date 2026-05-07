import React from 'react';

function TrendBoard({ products }) {
  return (
    <div className="trend-bg rounded-xl p-6 border border-blue-500/20 sticky top-6">
      <h3 className="text-lg font-bold text-blue-400 mb-4 flex items-center">
        <span className="mr-2">📈</span>
        趋势榜
      </h3>
      <div className="space-y-3">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="flex items-center p-3 bg-gray-800/30 rounded-lg border border-gray-700/50 hover:border-blue-500/30 transition-colors"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 ${
              index === 0 ? 'bg-yellow-500 text-black' :
              index === 1 ? 'bg-gray-400 text-black' :
              index === 2 ? 'bg-orange-600 text-white' :
              'bg-blue-600/50 text-blue-300'
            }`}>
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-gray-200 truncate">
                {product.name}
              </h4>
              <div className="flex items-center mt-1">
                <span className="text-xs text-gray-400 mr-2">{product.category}</span>
                <div className="flex items-center text-orange-400">
                  <span className="text-xs mr-1">🔥</span>
                  <span className="text-xs font-medium">{product.heat_score}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <span className="text-2xl mb-2 block">📊</span>
          暂无数据
        </div>
      )}
    </div>
  );
}

export default TrendBoard;
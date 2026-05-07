import React from 'react';

function Sidebar({ onCategoryChange, selectedCategory, categories }) {
  const allCategories = [
    { id: '', name: '全部' },
    { id: '人工智能', name: '人工智能' },
    { id: '机器学习', name: '机器学习' },
    { id: '自然语言处理', name: '自然语言处理' },
    { id: '计算机视觉', name: '计算机视觉' },
    { id: '机器人', name: '机器人' },
  ];

  const getCategoryCount = (categoryId) => {
    if (categoryId === '') return categories.reduce((sum, cat) => sum + cat.count, 0);
    const category = categories.find(cat => cat.name === categoryId);
    return category ? category.count : 0;
  };

  return (
    <aside className="sidebar-bg w-64 min-h-screen border-r border-blue-500/20">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-blue-400 mb-4">分类</h2>
        <ul className="space-y-2">
          {allCategories.map((category) => {
            const isSelected = selectedCategory === category.id;
            const count = getCategoryCount(category.id);
            return (
              <li key={category.id}>
                <button
                  onClick={() => onCategoryChange(category.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-600/20 border border-blue-500/50 text-blue-300 shadow-lg'
                      : 'text-gray-300 hover:bg-blue-600/10 hover:text-blue-400'
                  }`}
                >
                  <span>{category.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    isSelected ? 'bg-blue-500/30 text-blue-300' : 'bg-gray-700 text-gray-400'
                  }`}>
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;
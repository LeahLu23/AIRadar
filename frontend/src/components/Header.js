import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header({ onSearch, user, onLoginClick, onLogout }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    onSearch(term);
  };

  return (
    <header className="nav-bg shadow-lg border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center py-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold">A</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                AIRadar
              </h1>
              <p className="text-sm text-gray-400">AI 产品动态追踪平台</p>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="搜索 AI 产品..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full px-4 py-2 bg-gray-800/50 border border-blue-500/30 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <nav className="flex items-center gap-4">
              <Link to="/" className="text-gray-300 hover:text-blue-400 transition-colors">首页</Link>
              <Link to="/report" className="text-gray-300 hover:text-blue-400 transition-colors">日报</Link>
              <Link to="/compare" className="text-gray-300 hover:text-blue-400 transition-colors">对比</Link>
              <Link to="/insights" className="text-gray-300 hover:text-blue-400 transition-colors">洞察</Link>
              <Link to="/about" className="text-gray-300 hover:text-blue-400 transition-colors">关于</Link>
              {!user ? (
                <button
                  type="button"
                  onClick={onLoginClick}
                  className="rounded-full border border-blue-500/30 px-4 py-2 text-sm text-gray-300 hover:bg-blue-500/10 transition-colors"
                >
                  登录/注册
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 text-sm font-semibold text-blue-100">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-colors"
                  >
                    退出登录
                  </button>
                </div>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
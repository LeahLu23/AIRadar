import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../api';

function AuthModal({ open, onClose, onLoginSuccess }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = mode === 'login' ? '/api/users/login' : '/api/users/register';

    try {
      const response = await axios.post(`${API_BASE_URL}${endpoint}`, {
        email: email.trim().toLowerCase(),
        password,
      });
      const userData = response.data;
      onLoginSuccess(userData);
    } catch (err) {
      console.error('Auth error:', err);
      const message = err.response?.data?.error || '登录失败，请检查邮箱或密码。';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-md rounded-3xl border border-blue-500/20 bg-slate-950 p-6 shadow-2xl shadow-blue-500/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">{mode === 'login' ? '登录' : '注册'}</h2>
            <p className="text-sm text-gray-400">使用邮箱和密码登录 AIRadar。</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">关闭</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm text-gray-300">
            邮箱
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-blue-500/30 bg-slate-900 px-4 py-3 text-gray-100 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </label>
          <label className="block text-sm text-gray-300">
            密码
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-blue-500/30 bg-slate-900 px-4 py-3 text-gray-100 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-3 text-white font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {loading ? '提交中...' : mode === 'login' ? '登录' : '注册并登录'}
          </button>
        </form>

        <div className="mt-5 text-sm text-gray-400">
          {mode === 'login' ? (
            <p>
              还没有账号？
              <button
                type="button"
                onClick={() => { setMode('register'); setError(''); }}
                className="ml-2 text-blue-300 underline"
              >注册</button>
            </p>
          ) : (
            <p>
              已有账号？
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); }}
                className="ml-2 text-blue-300 underline"
              >登录</button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthModal;

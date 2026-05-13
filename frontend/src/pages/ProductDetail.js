import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../api';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [qaLoading, setQaLoading] = useState(false);
  const [favoriteMessage, setFavoriteMessage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAsk = async () => {
    if (!question.trim()) {
      return;
    }
    setQaLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/products/${id}/ask`, {
        question: question.trim(),
      });
      setAnswer(response.data.answer || 'AI 未返回回答。');
    } catch (error) {
      console.error('Error asking question:', error);
      setAnswer('AI 讨论模块暂时不可用，请稍后重试。');
    } finally {
      setQaLoading(false);
    }
  };

  const handleFavorite = async () => {
    const token = localStorage.getItem('airadar_token');
    if (!token) {
      setFavoriteMessage('请先登录后再收藏产品。');
      return;
    }

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/favorites`,
        { product_id: parseInt(id, 10) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFavoriteMessage(response.data.message || '收藏成功');
    } catch (error) {
      console.error('Error saving favorite:', error);
      setFavoriteMessage(error.response?.data?.error || '收藏失败，请稍后再试。');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen p-6 text-gray-300">
        加载中...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen p-6 text-gray-300">
        未找到该产品。
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-blue-300 mb-2">{product.name}</h1>
            <div className="flex flex-wrap gap-2 items-center text-sm text-gray-400">
              <span className="px-3 py-1 rounded-full bg-blue-600/20 text-blue-300 border border-blue-500/30">{product.category}</span>
              <span className="flex items-center gap-1">🔥 {product.heat_score}</span>
              <span>更新时间：{new Date(product.updated_at).toLocaleDateString('zh-CN')}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleFavorite}
              className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-lg hover:from-purple-500 hover:to-blue-400 transition-colors"
            >
              收藏
            </button>
            <Link
              to="/"
              className="rounded-full border border-blue-500/30 px-5 py-2 text-sm text-blue-200 hover:bg-blue-500/10 transition-colors"
            >
              返回首页
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            <div className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-xl shadow-blue-500/10">
              <h2 className="text-2xl font-semibold text-white mb-4">产品信息</h2>
              <div className="space-y-4 text-gray-300">
                <p>{product.description}</p>
                <div className="flex flex-wrap gap-2">
                  {product.tags && product.tags.split(',').map((tag, index) => (
                    <span key={index} className="bg-purple-600/20 text-purple-200 text-xs px-3 py-1 rounded-full border border-purple-500/30">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500">来源链接：
                  <a href={product.source_url} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-blue-200 ml-2">
                    {product.source_url}
                  </a>
                </p>
              </div>
            </div>

            <div className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-xl shadow-blue-500/10">
              <h2 className="text-2xl font-semibold text-white mb-4">AI 智能讨论</h2>
              <p className="text-sm text-gray-400 mb-4">输入你的问题，DeepSeek 将基于此产品信息回答。</p>
              <textarea
                rows={4}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="例如：这个产品在国内有竞品吗？"
                className="w-full resize-none rounded-2xl border border-blue-500/30 bg-gray-900/80 px-4 py-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleAsk}
                disabled={qaLoading || !question.trim()}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
              >
                {qaLoading ? '思考中...' : '提问 Claude'}
              </button>
              {answer && (
                <div className="mt-6 rounded-3xl bg-gray-950/80 border border-blue-500/20 p-5 text-gray-100">
                  <h3 className="text-lg font-semibold text-blue-300 mb-3">Claude 回答</h3>
                  <p className="whitespace-pre-wrap leading-relaxed">{answer}</p>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-xl shadow-blue-500/10">
              <h2 className="text-xl font-semibold text-white mb-4">完整信息</h2>
              <div className="space-y-3 text-gray-300 text-sm">
                <p><strong>名称：</strong>{product.name}</p>
                <p><strong>分类：</strong>{product.category}</p>
                <p><strong>热度：</strong>{product.heat_score}</p>
                <p><strong>创建时间：</strong>{new Date(product.created_at).toLocaleString('zh-CN')}</p>
                <p><strong>更新时间：</strong>{new Date(product.updated_at).toLocaleString('zh-CN')}</p>
                <p><strong>摘要：</strong>{product.summary}</p>
              </div>
            </div>
            {favoriteMessage && (
              <div className="rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-600/10 border border-blue-500/20 p-4 text-blue-100">
                {favoriteMessage}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
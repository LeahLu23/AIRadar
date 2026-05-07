import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../api';

function ReportPage() {
  const [summary, setSummary] = useState('');
  const [reportDate, setReportDate] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async (refresh = false) => {
    try {
      setLoading(true);
      setError('');
      const response = refresh
        ? await axios.post(`${API_BASE_URL}/api/reports/today`)
        : await axios.get(`${API_BASE_URL}/api/reports/today`);

      setSummary(response.data.summary || '今日暂无简报。');
      setProducts(response.data.products || []);
      setReportDate(response.data.date || '');
    } catch (err) {
      console.error('Error fetching report:', err);
      setError('无法获取今日报告，请稍后重试。');
    } finally {
      setLoading(false);
    }
  };

  const formattedDate = reportDate
    ? new Date(reportDate).toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-blue-300">今日 AI 简报</h1>
            <p className="text-gray-400 mt-2">系统根据已有产品数据生成今日行业动态与热门产品分析。</p>
            {formattedDate && <p className="mt-2 text-sm text-gray-500">{formattedDate}</p>}
          </div>
          <button
            onClick={() => fetchReport(true)}
            className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-all"
          >
            重新生成
          </button>
        </div>

        <div className="card-bg rounded-3xl border border-blue-500/20 p-8 shadow-xl shadow-blue-500/10 mb-8">
          {loading ? (
            <p className="text-gray-400">正在加载今日简报，请稍候...</p>
          ) : error ? (
            <p className="text-red-400">{error}</p>
          ) : (
            <p className="text-gray-100 leading-relaxed whitespace-pre-wrap">{summary}</p>
          )}
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">今日新增 / 更新产品</h2>
            <span className="text-sm text-gray-400">共 {products.length} 个产品</span>
          </div>
          {products.length === 0 ? (
            <div className="rounded-3xl border border-blue-500/20 bg-slate-950/80 p-6 text-gray-400">
              今日暂无新增或更新产品。
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {products.map((product) => (
                <div key={product.id} className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-xl shadow-blue-500/10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{product.name}</h3>
                      <p className="mt-2 text-gray-400">{product.description || '暂无描述'}</p>
                    </div>
                    <div className="text-right text-sm text-gray-400">
                      <p>热度：{product.heat_score}</p>
                      <p>更新时间：{new Date(product.updated_at).toLocaleDateString('zh-CN')}</p>
                    </div>
                  </div>
                  {product.summary && (
                    <p className="mt-4 text-gray-300 whitespace-pre-wrap">{product.summary}</p>
                  )}
                  {product.tags && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {product.tags.split(',').map((tag, index) => (
                        <span key={index} className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-200">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReportPage;
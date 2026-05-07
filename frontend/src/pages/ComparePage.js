import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../api';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function ComparePage() {
  const [leftProduct, setLeftProduct] = useState(null);
  const [rightProduct, setRightProduct] = useState(null);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const query = useQuery();
  const navigate = useNavigate();

  useEffect(() => {
    const ids = query.get('ids');
    if (!ids) {
      setError('请在首页选择两个产品进行对比。');
      setLoading(false);
      return;
    }

    const productIds = ids.split(',').map((id) => parseInt(id, 10)).filter(Boolean);
    if (productIds.length !== 2) {
      setError('请选择两个有效产品进行对比。');
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const responses = await Promise.all(
          productIds.map((id) => axios.get(`${API_BASE_URL}/api/products/${id}`))
        );
        setLeftProduct(responses[0].data);
        setRightProduct(responses[1].data);
        const analysisResponse = await axios.post(`${API_BASE_URL}/api/compare/analysis`, {
          product_ids: productIds,
        });
        setAnalysis(analysisResponse.data.analysis || '暂无分析结果。');
      } catch (err) {
        console.error(err);
        setError('对比分析加载失败，请重试。');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [query]);

  const handleBack = () => navigate('/');

  return (
    <div className="p-6">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-blue-400">产品对比分析</h1>
          <p className="text-gray-400 mt-2">从两个已选择的产品中获取AI对比洞察。</p>
        </div>
        <button
          type="button"
          onClick={handleBack}
          className="rounded-full border border-blue-500/30 px-4 py-2 text-sm text-gray-200 hover:bg-blue-500/10 transition"
        >
          返回首页
        </button>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400">对比分析加载中...</div>
      ) : error ? (
        <div className="rounded-2xl bg-red-500/10 border border-red-400/20 p-6 text-red-200">
          {error}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {[leftProduct, rightProduct].map((product, idx) => (
              <div key={product.id} className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-lg shadow-blue-500/10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white">{product.name}</h2>
                    <p className="text-sm text-gray-400">{product.category}</p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-3 py-1 text-sm text-white">
                    热度 {product.heat_score}
                  </span>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4">{product.description}</p>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>创建时间：{new Date(product.created_at).toLocaleDateString('zh-CN')}</p>
                  <p>标签：{product.tags || '暂无'}</p>
                </div>
                {product.source_url && (
                  <a
                    href={product.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-blue-300 hover:text-blue-200 text-sm"
                  >
                    查看原文链接
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-blue-500/20 bg-slate-950/60 p-6 shadow-xl shadow-blue-500/10">
            <h2 className="text-2xl font-bold text-blue-300 mb-4">AI 对比分析</h2>
            <p className="whitespace-pre-line text-gray-200 leading-relaxed">{analysis}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default ComparePage;

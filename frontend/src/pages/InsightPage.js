import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = ['#4f46e5', '#0ea5e9', '#8b5cf6', '#f97316', '#22c55e'];

function InsightPage() {
  const [insight, setInsight] = useState('');
  const [categoryCounts, setCategoryCounts] = useState([]);
  const [heatDistribution, setHeatDistribution] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/insights`);
        setInsight(response.data.insight || '暂无趋势洞察。');
        setCategoryCounts(response.data.category_counts || []);
        setHeatDistribution(response.data.heat_distribution || []);
      } catch (err) {
        console.error(err);
        setError('趋势洞察加载失败，请稍后重试。');
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-blue-400">趋势洞察</h1>
        <p className="text-gray-400 mt-2">实时展示AI产品热度分布与类别趋势。</p>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400">数据加载中...</div>
      ) : error ? (
        <div className="rounded-3xl bg-red-500/10 border border-red-400/20 p-6 text-red-200">{error}</div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-blue-500/20 bg-slate-950/60 p-6 shadow-lg shadow-blue-500/10">
            <h2 className="text-xl font-semibold text-white mb-4">类别分布</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryCounts} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="category" tick={{ fill: '#94a3b8' }} />
                  <YAxis tick={{ fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} />
                  <Bar dataKey="count" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-500/20 bg-slate-950/60 p-6 shadow-lg shadow-blue-500/10">
            <h2 className="text-xl font-semibold text-white mb-4">热度分布</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={heatDistribution}
                    dataKey="count"
                    nameKey="range"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#6366f1"
                    label
                  >
                    {heatDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} />
                  <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: '#94a3b8' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl border border-blue-500/20 bg-slate-950/60 p-6 shadow-lg shadow-blue-500/10">
            <h2 className="text-xl font-semibold text-white mb-4">AI 趋势洞察</h2>
            <p className="whitespace-pre-line text-gray-200 leading-relaxed">{insight}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default InsightPage;

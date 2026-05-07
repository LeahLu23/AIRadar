import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../api';

function FeedbackButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState('suggestion');
  const [content, setContent] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      setSubmitMessage('请填写反馈内容');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('airadar_token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      await axios.post(`${API_BASE_URL}/api/feedback`, {
        type: feedbackType,
        content: content.trim(),
        email: email.trim() || undefined
      }, { headers });

      setSubmitMessage('反馈提交成功！感谢您的建议。');
      setContent('');
      setEmail('');
      setTimeout(() => {
        setIsOpen(false);
        setSubmitMessage('');
      }, 2000);
    } catch (error) {
      console.error('提交反馈失败:', error);
      setSubmitMessage('提交失败，请稍后重试。');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* 悬浮按钮 */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center text-white font-bold text-xl z-50"
        title="提交反馈"
      >
        💬
      </button>

      {/* 反馈模态框 */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card-bg rounded-3xl border border-blue-500/20 p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-blue-400">提交反馈</h3>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  反馈类型
                </label>
                <select
                  value={feedbackType}
                  onChange={(e) => setFeedbackType(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-800/50 border border-blue-500/30 rounded-lg text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="suggestion">功能建议</option>
                  <option value="bug">问题反馈</option>
                  <option value="other">其他</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  反馈内容
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="请详细描述您的反馈..."
                  rows={4}
                  className="w-full px-3 py-2 bg-gray-800/50 border border-blue-500/30 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  联系邮箱（可选）
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-3 py-2 bg-gray-800/50 border border-blue-500/30 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {submitMessage && (
                <div className={`text-sm ${submitMessage.includes('成功') ? 'text-green-400' : 'text-red-400'}`}>
                  {submitMessage}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-4 py-2 border border-blue-500/30 rounded-lg text-gray-300 hover:bg-blue-500/10 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '提交中...' : '提交反馈'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default FeedbackButton;
import React from 'react';

function AboutPage() {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-blue-400 mb-4">关于 AIRadar</h1>
          <p className="text-gray-400 text-lg">AI 产品动态追踪平台，让您随时掌握 AI 行业的最新发展趋势</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* 产品定位 */}
          <div className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-lg shadow-blue-500/10">
            <h2 className="text-2xl font-bold text-blue-300 mb-4">🎯 产品定位</h2>
            <p className="text-gray-300 leading-relaxed">
              AIRadar 是一个专注于 AI 产品动态追踪的专业平台。我们致力于为开发者、企业家和 AI 爱好者提供及时、准确的 AI 产品信息，帮助用户发现创新产品，把握行业机遇。
            </p>
          </div>

          {/* 目标用户 */}
          <div className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-lg shadow-blue-500/10">
            <h2 className="text-2xl font-bold text-blue-300 mb-4">👥 目标用户</h2>
            <ul className="text-gray-300 space-y-2">
              <li>• <strong>开发者</strong>：寻找 AI 工具和 API 服务</li>
              <li>• <strong>创业者</strong>：发现市场机会和竞争对手</li>
              <li>• <strong>企业用户</strong>：评估 AI 解决方案</li>
              <li>• <strong>AI 爱好者</strong>：跟踪行业最新动态</li>
            </ul>
          </div>

          {/* 核心价值 */}
          <div className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-lg shadow-blue-500/10">
            <h2 className="text-2xl font-bold text-blue-300 mb-4">💎 核心价值</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-blue-400 text-xl">⚡</span>
                <div>
                  <h3 className="text-white font-semibold">实时更新</h3>
                  <p className="text-gray-400 text-sm">每日自动采集最新 AI 产品信息</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-400 text-xl">🔍</span>
                <div>
                  <h3 className="text-white font-semibold">智能分析</h3>
                  <p className="text-gray-400 text-sm">AI 驱动的产品对比和趋势洞察</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-400 text-xl">📊</span>
                <div>
                  <h3 className="text-white font-semibold">数据可视化</h3>
                  <p className="text-gray-400 text-sm">直观的图表展示产品热度和分类分布</p>
                </div>
              </div>
            </div>
          </div>

          {/* 功能路线图 */}
          <div className="card-bg rounded-3xl border border-blue-500/20 p-6 shadow-lg shadow-blue-500/10">
            <h2 className="text-2xl font-bold text-blue-300 mb-4">🗺️ 功能路线图</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-green-400 font-semibold">✅ 已完成</h3>
                <ul className="text-gray-400 text-sm mt-2 space-y-1">
                  <li>• AI 产品信息采集和展示</li>
                  <li>• 产品详情页和问答功能</li>
                  <li>• 用户注册登录系统</li>
                  <li>• 产品收藏功能</li>
                  <li>• 每日 AI 动态报告</li>
                  <li>• 产品对比分析</li>
                  <li>• 趋势洞察图表</li>
                  <li>• 用户反馈系统</li>
                </ul>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="text-yellow-400 font-semibold">🔄 进行中</h3>
                <ul className="text-gray-400 text-sm mt-2 space-y-1">
                  <li>• 移动端适配优化</li>
                  <li>• 高级搜索和筛选功能</li>
                  <li>• 产品推荐算法</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-blue-400 font-semibold">📋 规划中</h3>
                <ul className="text-gray-400 text-sm mt-2 space-y-1">
                  <li>• AI 产品评测系统</li>
                  <li>• 行业报告生成</li>
                  <li>• API 服务集成</li>
                  <li>• 多语言支持</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 联系我们 */}
        <div className="mt-8 card-bg rounded-3xl border border-blue-500/20 p-6 shadow-lg shadow-blue-500/10">
          <h2 className="text-2xl font-bold text-blue-300 mb-4">📞 联系我们</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            如果您有任何问题、建议或合作意向，欢迎通过右下角的反馈按钮联系我们。
            我们重视每一条反馈，会尽快回复并持续改进产品。
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>📧 邮箱：feedback@airadar.com</span>
            <span>🌐 官网：www.airadar.com</span>
            <span>📱 版本：v1.0.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
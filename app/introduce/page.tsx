import Image from "next/image";

export default function Introduce() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            🥗 饮食健康指南
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            探索健康饮食的奥秘，让每一口都成为滋养身心的力量
          </p>
        </div>

        {/* 主要内容区域 */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* 健康饮食原则 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold text-green-700 mb-6 flex items-center">
              🌟 健康饮食原则
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-green-500 text-xl mr-3">✓</span>
                <div>
                  <strong className="text-gray-800">均衡营养</strong>
                  <p className="text-gray-600 text-sm">确保碳水化合物、蛋白质、脂肪、维生素和矿物质的平衡摄入</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 text-xl mr-3">✓</span>
                <div>
                  <strong className="text-gray-800">多样化选择</strong>
                  <p className="text-gray-600 text-sm">每天摄入不同颜色的蔬菜水果，获得丰富的植物营养素</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 text-xl mr-3">✓</span>
                <div>
                  <strong className="text-gray-800">适量控制</strong>
                  <p className="text-gray-600 text-sm">控制食物份量，避免过量摄入，保持健康的体重</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 text-xl mr-3">✓</span>
                <div>
                  <strong className="text-gray-800">规律进餐</strong>
                  <p className="text-gray-600 text-sm">定时定量，避免暴饮暴食，维持稳定的血糖水平</p>
                </div>
              </li>
            </ul>
          </div>

          {/* 营养金字塔 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold text-blue-700 mb-6 flex items-center">
              🏗️ 营养金字塔
            </h2>
            <div className="space-y-3">
              <div className="flex items-center bg-red-100 p-3 rounded-lg">
                <span className="text-red-600 font-bold text-sm w-20">少量</span>
                <span className="text-gray-700">糖类、油脂、盐分</span>
              </div>
              <div className="flex items-center bg-yellow-100 p-3 rounded-lg">
                <span className="text-yellow-600 font-bold text-sm w-20">适量</span>
                <span className="text-gray-700">奶类、蛋类、豆类、肉类</span>
              </div>
              <div className="flex items-center bg-orange-100 p-3 rounded-lg">
                <span className="text-orange-600 font-bold text-sm w-20">适量</span>
                <span className="text-gray-700">蔬菜类</span>
              </div>
              <div className="flex items-center bg-green-100 p-3 rounded-lg">
                <span className="text-green-600 font-bold text-sm w-20">适量</span>
                <span className="text-gray-700">水果类</span>
              </div>
              <div className="flex items-center bg-blue-100 p-3 rounded-lg">
                <span className="text-blue-600 font-bold text-sm w-20">最多</span>
                <span className="text-gray-700">全谷物、糙米、燕麦</span>
              </div>
            </div>
          </div>
        </div>

        {/* 健康食材推荐 */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
            🥕 超级食物推荐
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="text-4xl mb-3">🥬</div>
              <h3 className="font-bold text-green-700 mb-2">绿叶蔬菜</h3>
              <p className="text-sm text-gray-600">富含叶酸、维生素K和铁质，有助于心血管健康</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
              <div className="text-4xl mb-3">🥑</div>
              <h3 className="font-bold text-orange-700 mb-2">牛油果</h3>
              <p className="text-sm text-gray-600">健康脂肪和纤维的优质来源，有助于大脑健康</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="text-4xl mb-3">🐟</div>
              <h3 className="font-bold text-blue-700 mb-2">深海鱼类</h3>
              <p className="text-sm text-gray-600">Omega-3脂肪酸丰富，有益于心脏和大脑功能</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl">
              <div className="text-4xl mb-3">🍅</div>
              <h3 className="font-bold text-red-700 mb-2">番茄</h3>
              <p className="text-sm text-gray-600">富含番茄红素，具有强大的抗氧化作用</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl">
              <div className="text-4xl mb-3">🥜</div>
              <h3 className="font-bold text-yellow-700 mb-2">坚果</h3>
              <p className="text-sm text-gray-600">蛋白质和健康脂肪的完美结合，适量食用有益健康</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <div className="text-4xl mb-3">🫐</div>
              <h3 className="font-bold text-purple-700 mb-2">浆果</h3>
              <p className="text-sm text-gray-600">抗氧化剂含量极高，有助于延缓衰老</p>
            </div>
          </div>
        </div>

        {/* 饮食建议 */}
        <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">
            💡 实用饮食建议
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-lg mb-3">✅ 应该做的</h3>
              <ul className="space-y-2 text-sm">
                <li>• 每天至少喝8杯水</li>
                <li>• 选择全谷物而非精制谷物</li>
                <li>• 多吃新鲜蔬菜和水果</li>
                <li>• 选择瘦肉和鱼类</li>
                <li>• 限制加工食品的摄入</li>
                <li>• 细嚼慢咽，享受每一口</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">❌ 应该避免</h3>
              <ul className="space-y-2 text-sm">
                <li>• 过量摄入糖分和盐分</li>
                <li>• 经常食用快餐和垃圾食品</li>
                <li>• 过度饮酒和含糖饮料</li>
                <li>• 暴饮暴食或节食过度</li>
                <li>• 忽略早餐的重要性</li>
                <li>• 边吃边做其他事情</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 返回首页按钮 */}
        <div className="text-center mt-8">
          <a
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-full hover:from-green-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            🏠 返回首页
          </a>
        </div>
      </div>
    </div>
  );
}

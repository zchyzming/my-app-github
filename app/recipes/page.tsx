import Link from "next/link";

export default function RecipesPage() {
  const recipes = [
    {
      id: 1,
      title: "彩虹蔬菜沙拉",
      image: "🥗",
      difficulty: "简单",
      time: "15分钟",
      calories: "120卡",
      category: "沙拉",
      description: "新鲜蔬菜搭配特制酱汁，营养丰富，口感清爽",
      ingredients: ["生菜", "胡萝卜", "黄瓜", "番茄", "紫甘蓝", "橄榄油", "柠檬汁"],
      tags: ["低卡", "素食", "快手菜"]
    },
    {
      id: 2,
      title: "三文鱼牛油果卷",
      image: "🍣",
      difficulty: "中等",
      time: "25分钟",
      calories: "280卡",
      category: "主菜",
      description: "优质蛋白质与健康脂肪的完美结合",
      ingredients: ["三文鱼", "牛油果", "紫菜", "米饭", "芥末", "酱油"],
      tags: ["高蛋白", "Omega-3", "日式"]
    },
    {
      id: 3,
      title: "藜麦蔬菜炒饭",
      image: "🍚",
      difficulty: "简单",
      time: "20分钟",
      calories: "200卡",
      category: "主食",
      description: "超级食物藜麦与新鲜蔬菜的完美搭配",
      ingredients: ["藜麦", "西兰花", "胡萝卜", "豌豆", "洋葱", "橄榄油", "盐"],
      tags: ["全谷物", "高纤维", "素食"]
    },
    {
      id: 4,
      title: "希腊酸奶果昔碗",
      image: "🥤",
      difficulty: "简单",
      time: "10分钟",
      calories: "180卡",
      category: "早餐",
      description: "营养丰富的早餐选择，开启美好一天",
      ingredients: ["希腊酸奶", "蓝莓", "香蕉", "燕麦", "蜂蜜", "坚果"],
      tags: ["高蛋白", "抗氧化", "快手菜"]
    },
    {
      id: 5,
      title: "烤蔬菜配香草鸡胸肉",
      image: "🍗",
      difficulty: "中等",
      time: "35分钟",
      calories: "320卡",
      category: "主菜",
      description: "低脂高蛋白的健康主菜选择",
      ingredients: ["鸡胸肉", "西兰花", "胡萝卜", "红薯", "迷迭香", "橄榄油", "盐"],
      tags: ["高蛋白", "低脂", "烤制"]
    },
    {
      id: 6,
      title: "坚果能量球",
      image: "🍪",
      difficulty: "简单",
      time: "15分钟",
      calories: "150卡",
      category: "零食",
      description: "天然无添加的健康零食",
      ingredients: ["杏仁", "椰枣", "可可粉", "椰子油", "香草精"],
      tags: ["无糖", "高能量", "素食"]
    }
  ];

  const categories = ["全部", "沙拉", "主菜", "主食", "早餐", "零食"];
  const difficulties = ["全部", "简单", "中等", "困难"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            🍽️ 健康食谱
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            精选美味又营养的健康食谱，让每一餐都成为滋养身心的享受
          </p>
        </div>
      </div>

      {/* 筛选器 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">分类筛选</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    className="px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-medium hover:from-orange-200 hover:to-red-200 transition-all duration-300"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">难度筛选</h3>
              <div className="flex flex-wrap gap-2">
                {difficulties.map((difficulty) => (
                  <button
                    key={difficulty}
                    className="px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-medium hover:from-orange-200 hover:to-red-200 transition-all duration-300"
                  >
                    {difficulty}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 食谱网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              {/* 食谱图片 */}
              <div className="text-center mb-4">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl flex items-center justify-center text-5xl group-hover:scale-110 transition-transform duration-300">
                  {recipe.image}
                </div>
              </div>

              {/* 食谱信息 */}
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                  {recipe.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{recipe.description}</p>
                
                {/* 标签 */}
                <div className="flex flex-wrap justify-center gap-1 mb-4">
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-md text-xs">
                    {recipe.category}
                  </span>
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded-md text-xs">
                    {recipe.difficulty}
                  </span>
                </div>

                {/* 营养信息 */}
                <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mb-4">
                  <div className="text-center">
                    <div className="font-semibold">⏱️ {recipe.time}</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">🔥 {recipe.calories}</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">📊 {recipe.difficulty}</div>
                  </div>
                </div>
              </div>

              {/* 主要食材 */}
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">主要食材：</h4>
                <div className="flex flex-wrap gap-1">
                  {recipe.ingredients.slice(0, 4).map((ingredient, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                    >
                      {ingredient}
                    </span>
                  ))}
                  {recipe.ingredients.length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      +{recipe.ingredients.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* 健康标签 */}
              <div className="flex flex-wrap gap-1 mb-4">
                {recipe.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* 查看详情按钮 */}
              <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                查看详细做法
              </button>
            </div>
          ))}
        </div>

        {/* 加载更多 */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            加载更多食谱
          </button>
        </div>
      </div>
    </div>
  );
}

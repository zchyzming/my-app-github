"use client";

import { useState } from "react";

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("posts");

  const posts = [
    {
      id: 1,
      author: "健康达人小李",
      avatar: "👨‍⚕️",
      time: "2小时前",
      content: "今天尝试了新的藜麦沙拉配方，营养丰富又美味！分享给大家：藜麦+牛油果+坚果+柠檬汁，简单易做，推荐！",
      likes: 24,
      comments: 8,
      tags: ["食谱分享", "藜麦", "沙拉"],
      image: "🥗"
    },
    {
      id: 2,
      author: "营养师小王",
      avatar: "👩‍⚕️",
      time: "4小时前",
      content: "关于减脂期间如何选择蛋白质，我建议优先选择鸡胸肉、鱼类和豆制品。这些食物不仅蛋白质含量高，而且脂肪含量相对较低。",
      likes: 36,
      comments: 12,
      tags: ["营养知识", "减脂", "蛋白质"],
      image: "💪"
    },
    {
      id: 3,
      author: "健身爱好者",
      avatar: "🏃‍♂️",
      time: "6小时前",
      content: "坚持健康饮食一个月了，体重下降了3kg，精神状态也好了很多。感谢这个社区的朋友们的鼓励和支持！",
      likes: 42,
      comments: 15,
      tags: ["减重成功", "坚持", "分享"],
      image: "🎉"
    },
    {
      id: 4,
      author: "素食主义者",
      avatar: "🌱",
      time: "8小时前",
      content: "分享一道纯素食的豆腐蔬菜汤，营养均衡，味道鲜美。豆腐提供优质蛋白质，各种蔬菜提供维生素和矿物质。",
      likes: 18,
      comments: 6,
      tags: ["素食", "汤品", "蛋白质"],
      image: "🍲"
    }
  ];

  const users = [
    { name: "健康达人小李", avatar: "👨‍⚕️", followers: 1200, posts: 45 },
    { name: "营养师小王", avatar: "👩‍⚕️", followers: 2100, posts: 78 },
    { name: "健身爱好者", avatar: "🏃‍♂️", followers: 890, posts: 32 },
    { name: "素食主义者", avatar: "🌱", followers: 1500, posts: 56 },
    { name: "减脂达人", avatar: "💪", followers: 980, posts: 28 },
    { name: "健康妈妈", avatar: "👩‍👧", followers: 750, posts: 41 }
  ];

  const topics = [
    { name: "减脂饮食", count: 156, color: "from-red-500 to-pink-500" },
    { name: "增肌营养", count: 89, color: "from-blue-500 to-indigo-500" },
    { name: "素食生活", count: 67, color: "from-green-500 to-teal-500" },
    { name: "健康食谱", count: 234, color: "from-orange-500 to-yellow-500" },
    { name: "营养知识", count: 178, color: "from-purple-500 to-pink-500" },
    { name: "运动营养", count: 92, color: "from-cyan-500 to-blue-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-50">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            👥 健康社区
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            与健康爱好者一起分享经验，互相鼓励，共同成长
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 侧边栏 */}
          <div className="lg:col-span-1 space-y-6">
            {/* 热门话题 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🔥 热门话题</h3>
              <div className="space-y-3">
                {topics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                    <span className="text-sm font-medium text-gray-700">{topic.name}</span>
                    <span className="text-xs text-gray-500">{topic.count} 讨论</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 活跃用户 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">⭐ 活跃用户</h3>
              <div className="space-y-3">
                {users.slice(0, 5).map((user, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                    <div className="text-2xl">{user.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 truncate">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.followers} 关注者</div>
                    </div>
                    <button className="px-3 py-1 bg-gradient-to-r from-teal-500 to-green-500 text-white text-xs rounded-full hover:from-teal-600 hover:to-green-600 transition-all duration-300">
                      关注
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 主要内容区域 */}
          <div className="lg:col-span-3">
            {/* 标签页 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-6">
              <div className="flex space-x-1">
                <button
                  onClick={() => setActiveTab("posts")}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === "posts"
                      ? "bg-gradient-to-r from-teal-500 to-green-500 text-white shadow-lg"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  📝 最新动态
                </button>
                <button
                  onClick={() => setActiveTab("questions")}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === "questions"
                      ? "bg-gradient-to-r from-teal-500 to-green-500 text-white shadow-lg"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  ❓ 问答求助
                </button>
                <button
                  onClick={() => setActiveTab("achievements")}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === "achievements"
                      ? "bg-gradient-to-r from-teal-500 to-green-500 text-white shadow-lg"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  🏆 成就分享
                </button>
              </div>
            </div>

            {/* 发布区域 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-6">
              <div className="flex items-start space-x-4">
                <div className="text-3xl">👤</div>
                <div className="flex-1">
                  <textarea
                    placeholder="分享您的健康心得、食谱或问题..."
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                    rows={3}
                  />
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-gray-200 transition-colors">
                        📷 图片
                      </button>
                      <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-gray-200 transition-colors">
                        🏷️ 标签
                      </button>
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-teal-500 to-green-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-green-600 transition-all duration-300">
                      发布
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 动态列表 */}
            <div className="space-y-6">
              {posts.map((post) => (
                <div key={post.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{post.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold text-gray-800">{post.author}</span>
                        <span className="text-gray-500 text-sm">{post.time}</span>
                      </div>
                      <p className="text-gray-700 mb-4">{post.content}</p>
                      
                      {/* 标签 */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gradient-to-r from-teal-100 to-green-100 text-teal-700 rounded-full text-sm"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* 互动按钮 */}
                      <div className="flex items-center space-x-6">
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition-colors">
                          <span>👍</span>
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition-colors">
                          <span>💬</span>
                          <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition-colors">
                          <span>🔄</span>
                          <span>分享</span>
                        </button>
                      </div>
                    </div>
                    <div className="text-4xl opacity-50">{post.image}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* 加载更多 */}
            <div className="text-center mt-8">
              <button className="px-8 py-4 bg-gradient-to-r from-teal-500 to-green-500 text-white font-semibold rounded-full hover:from-teal-600 hover:to-green-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                加载更多动态
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

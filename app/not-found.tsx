import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 标题区域 */}
        <div className="mb-12">
          <div className="text-9xl md:text-[12rem] font-bold text-transparent bg-clip-text gradient-text mb-4 floating-element">
            404
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 floating-element">
            🚀 页面飞走了！
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            抱歉，您要找的页面可能已经搬家了，或者从未存在过。让我们帮您找到正确的方向！
          </p>
        </div>

        {/* 装饰性元素 */}
        <div className="relative mb-12">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-r from-blue-200 to-purple-200 opacity-20 animate-ping"></div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="w-24 h-24 md:w-36 md:h-36 rounded-full bg-gradient-to-r from-blue-300 to-purple-300 opacity-30 animate-bounce"></div>
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl md:text-6xl">
            🔍
          </div>
        </div>

        {/* 建议操作 */}
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 glow-effect">
              <div className="text-3xl mb-3 floating-element">🏠</div>
              <h3 className="font-bold text-gray-800 mb-2">回到首页</h3>
              <p className="text-sm text-gray-600">重新开始您的旅程</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 glow-effect">
              <div className="text-3xl mb-3 floating-element">🥗</div>
              <h3 className="font-bold text-gray-800 mb-2">健康指南</h3>
              <p className="text-sm text-gray-600">探索饮食健康知识</p>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span className="mr-2">🏠</span>
              返回首页
            </Link>
            <Link
              href="/introduce"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-full hover:from-green-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span className="mr-2">🥗</span>
              饮食健康指南
            </Link>
          </div>
        </div>

        {/* 底部装饰 */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-500 text-sm">
            <span>💡</span>
            <span>提示：检查网址是否正确，或使用导航菜单</span>
          </div>
        </div>

        {/* 浮动装饰元素 */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-300 rounded-full animate-ping opacity-60"></div>
          <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-300 rounded-full animate-ping opacity-40" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-indigo-300 rounded-full animate-ping opacity-50" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-blue-200 rounded-full animate-ping opacity-30" style={{animationDelay: '0.5s'}}></div>
        </div>
      </div>
    </div>
  );
}

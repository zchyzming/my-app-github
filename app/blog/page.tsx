import Link from "next/link";
import { getAllBlogPosts } from "@/lib/blog-data";

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            📝 健康博客
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            探索健康生活的奥秘，分享营养知识，让每一篇文章都成为您健康路上的明灯
          </p>
        </div>
      </div>

      {/* 博客内容区域 */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* 统计信息 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="text-3xl mb-2">📚</div>
            <div className="text-2xl font-bold text-blue-600">{posts.length}</div>
            <div className="text-gray-600">文章总数</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="text-3xl mb-2">🏷️</div>
            <div className="text-2xl font-bold text-green-600">
              {Array.from(new Set(posts.flatMap(post => post.tags))).length}
            </div>
            <div className="text-gray-600">标签数量</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="text-3xl mb-2">📖</div>
            <div className="text-2xl font-bold text-purple-600">
              {posts.reduce((total, post) => total + post.readTime, 0)}
            </div>
            <div className="text-gray-600">总阅读时间(分钟)</div>
          </div>
        </div>

        {/* 博客文章列表 */}
        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* 文章图片/图标 */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center text-4xl md:text-5xl">
                    {post.image}
                  </div>
                </div>

                {/* 文章内容 */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {new Date(post.publishedAt).toLocaleDateString('zh-CN')}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {post.readTime} 分钟阅读
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center justify-between">
                    <div className="flex flex-wrap gap-2 mb-3 md:mb-0">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                      阅读全文
                      <span className="ml-2">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 返回首页按钮 */}
        <div className="text-center mt-12">
          <Link
            href="/"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-full hover:from-green-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <span className="mr-2">🏠</span>
            返回首页
          </Link>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getAllBlogPosts } from "@/lib/blog-data";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 文章头部 */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-8">
          <div className="flex items-center gap-2 mb-4">
            <Link
              href="/blog"
              className="text-blue-200 hover:text-white transition-colors"
            >
              ← 返回博客列表
            </Link>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium">
              {post.category}
            </span>
            <span className="text-blue-200">
              {new Date(post.publishedAt).toLocaleDateString('zh-CN')}
            </span>
            <span className="text-blue-200">
              {post.readTime} 分钟阅读
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-blue-200">
            <span>👤 {post.author}</span>
            <span>•</span>
            <span>📅 {new Date(post.publishedAt).toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>
        </div>
      </div>

      {/* 文章内容 */}
      <div className="max-w-4xl mx-auto px-8 py-12">
        <article className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-lg">
          {/* 文章摘要 */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8 border-l-4 border-blue-500">
            <p className="text-lg text-gray-700 leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          {/* 文章图标 */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl text-4xl mb-4">
              {post.image}
            </div>
          </div>

          {/* 文章正文 */}
          <div className="prose prose-lg max-w-none">
            <div 
              className="text-gray-800 leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: post.content
                  .replace(/\n/g, '<br>')
                  .replace(/#{1,6}\s+(.+)/g, (match, title) => {
                    const level = match.match(/^#+/)[0].length;
                    return `<h${level} class="text-${level === 1 ? '3xl' : level === 2 ? '2xl' : 'xl'} font-bold text-gray-800 mt-8 mb-4">${title}</h${level}>`;
                  })
                  .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>')
                  .replace(/\*(.+?)\*/g, '<em class="italic text-gray-700">$1</em>')
                  .replace(/^- (.+)/gm, '<li class="ml-4 mb-2">$1</li>')
                  .replace(/(<li.*<\/li>)/gs, '<ul class="list-disc list-inside mb-4 space-y-2">$1</ul>')
                  .replace(/^(\d+)\. (.+)/gm, '<li class="ml-4 mb-2">$2</li>')
                  .replace(/(<li.*<\/li>)/gs, '<ol class="list-decimal list-inside mb-4 space-y-2">$1</ol>')
                  .replace(/`(.+?)`/g, '<code class="bg-gray-100 px-2 py-1 rounded text-sm font-mono">$1</code>')
                  .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-blue-600 hover:text-blue-800 underline">$1</a>')
              }}
            />
          </div>

          {/* 文章标签 */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">标签</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium hover:from-blue-200 hover:to-purple-200 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* 导航按钮 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold rounded-full hover:from-gray-600 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <span className="mr-2">←</span>
            返回博客列表
          </Link>
          
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-full hover:from-green-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <span className="mr-2">🏠</span>
            返回首页
          </Link>
        </div>
      </div>
    </div>
  );
}

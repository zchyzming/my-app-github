import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "健康生活 - 专业的健康饮食指导平台",
  description: "提供专业的健康饮食指导、营养知识、健康食谱和营养计算工具，让健康成为生活的一部分。",
  keywords: "健康饮食, 营养指导, 健康食谱, 营养计算, 健康生活",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

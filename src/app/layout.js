import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumb, { BreadcrumbContainer } from '@/components/Breadcrumb'
import { getHomepageSEO } from '@/utils/seoUtils'

const inter = Inter({ subsets: ['latin'] })

// 生成默认SEO元数据
const seoData = getHomepageSEO();

export const metadata = {
  title: {
    default: seoData.title,
    template: '%s | Grow a Garden Cooking Recipes'
  },
  description: seoData.description,
  keywords: seoData.keywords,
  openGraph: {
    title: seoData.title,
    description: seoData.description,
    type: 'website',
    siteName: 'Grow a Garden Cooking Recipes'
  },
  twitter: {
    card: 'summary_large_image',
    title: seoData.title,
    description: seoData.description
  }
}

/**
 * 根布局组件
 * 提供全局样式、主题支持和完整的页面布局结构
 * 包含头部导航、面包屑导航、主内容区域和页脚
 */
export default function RootLayout({ children }) {
  return (
    <html lang="zh" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            {/* 头部导航 */}
            <Header />
            
            {/* 面包屑导航 */}
            <BreadcrumbContainer>
              <Breadcrumb />
            </BreadcrumbContainer>
            
            {/* 主内容区域 */}
            <main className="flex-1">
              {children}
            </main>
            
            {/* 页脚 */}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
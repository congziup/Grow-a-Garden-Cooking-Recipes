'use client';

import Link from 'next/link';

/**
 * 全局页脚组件
 * 提供网站底部导航、版权信息和社交媒体链接
 * 支持响应式设计
 */
export default function Footer() {

  /**
   * 社交媒体链接配置 - 暂时移除无效链接
   */
  const socialLinks = [];

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            {/* 品牌信息 */}
            <div className="mb-8 md:mb-0">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">🍳</span>
                </div>
                <span className="text-xl font-bold text-white">Garden Recipes</span>
              </div>
              <p className="text-gray-300 dark:text-gray-400 mb-6 max-w-md">
                Discover delicious recipes and share the joy of cooking.
              </p>
            </div>

            {/* 快速链接 */}
            <div className="grid grid-cols-2 gap-8 md:gap-12">
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
                  Recipes
                </h3>
                <ul className="space-y-2">
                  <li><Link href="/recipes" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-gray-200 transition-colors duration-200 text-sm">All Recipes</Link></li>
                  <li><Link href="/categories" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-gray-200 transition-colors duration-200 text-sm">Categories</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
                  Support
                </h3>
                <ul className="space-y-2">
                  <li><Link href="/about" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-gray-200 transition-colors duration-200 text-sm">About</Link></li>
                  <li><Link href="/faq" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-gray-200 transition-colors duration-200 text-sm">FAQ</Link></li>
                  <li><Link href="/contact" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-gray-200 transition-colors duration-200 text-sm">Contact</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 版权信息 */}
        <div className="border-t border-gray-800 dark:border-gray-700 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between text-sm text-gray-400 dark:text-gray-500">
            <p>
              © {new Date().getFullYear()} Garden Recipes. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <Link href="/privacy" className="hover:text-white dark:hover:text-gray-200 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white dark:hover:text-gray-200 transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
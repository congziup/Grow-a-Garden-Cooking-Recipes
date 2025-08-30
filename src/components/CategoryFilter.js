'use client';

import Link from 'next/link';
import { getAllCategories } from '@/utils/recipeUtils';

/**
 * 食谱分类过滤组件
 * 提供按类别筛选食谱的功能
 */
export default function CategoryFilter({ recipesData, selectedCategory, onCategoryChange }) {
  const categories = getAllCategories(recipesData);
  
  // 备用类别图标映射 - 当数据中没有图标时使用
  const fallbackCategoryIcons = {
    'Soup': '🍜',
    'Salad': '🥗', 
    'Cake': '🍰',
    'Pie': '🥧',
    'Burger': '🍔',
    'Sweet Tea': '🧋',
    'Porridge': '🥣',
    'Spaghetti': '🍝',
    'Corndog': '🌭',
    'Donut': '🍩',
    'Sandwich': '🥪'
  };

  return (
    <div className="bg-white dark:bg-gray-900 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Popular Categories
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Explore the most popular recipe categories
          </p>
        </div>
        
        <div className="flex justify-center items-center gap-12 mb-12">
          {/* 类别选项 */}
          {categories.slice(0, 6).map((category) => {
            // 支持新旧数据结构
            const categoryName = typeof category === 'string' ? category : category.name;
            const categoryIcon = typeof category === 'object' ? category.icon : fallbackCategoryIcons[category];
            const categoryId = typeof category === 'object' ? category.id : category;
            
            return (
              <button
                key={categoryId}
                onClick={() => onCategoryChange(categoryName)}
                className={`flex flex-col items-center transition-all duration-200 ${
                  selectedCategory === categoryName
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400'
                }`}
            >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-all duration-200 ${
                  selectedCategory === categoryName
                    ? 'bg-green-100 dark:bg-green-900 border-2 border-green-500 dark:border-green-400'
                    : 'bg-gray-100 dark:bg-gray-800 hover:bg-green-50 dark:hover:bg-green-900/20'
                }`}>
                  <span className="text-3xl">
                    {categoryIcon || '🍽️'}
                  </span>
                </div>
                <span className="font-medium text-sm">{categoryName}</span>
              </button>
            );
          })}
        </div>
        
        <div className="text-center">
          <Link href="/categories" className="inline-block bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200">
            View All Categories
          </Link>
        </div>
      </div>
    </div>
  );
}
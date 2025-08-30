'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getAllCategories, getRecipesByCategory } from '@/utils/recipeUtils';
import { createCategorySlug } from '@/utils/slugUtils';
import CategoryTag from '@/components/CategoryTag';

/**
 * 分类汇总页面组件
 * 显示所有食谱分类的概览和统计信息
 */
export default function CategoriesPage() {
  const [recipesData, setRecipesData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    /**
     * 获取食谱数据
     */
    const fetchRecipesData = async () => {
      try {
        const response = await fetch('/recipes.json');
        const data = await response.json();
        setRecipesData(data);
      } catch (error) {
        console.error('Error fetching recipes data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipesData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading categories...</p>
        </div>
      </div>
    );
  }

  if (!recipesData) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Something went wrong</h1>
          <p className="text-red-600 dark:text-red-400 mb-4">Error loading categories data</p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }

  const categories = getAllCategories(recipesData);

  // 类别图标映射 - 为每个分类分配独特的图标
  const categoryIcons = {
    'Soup': '🍜',
    'Salad': '🥗', 
    'Cake': '🍰',
    'Donut': '🍩',
    'Sandwich': '🥪',
    'Pie': '🥧',
    'Burger': '🍔',
    'Hot Dog': '🌭',
    'Waffle': '🧇',
    'Ice Cream': '🍦',
    'Sushi': '🍣',
    'Pizza': '🍕',
    'Smoothie': '🥤',
    'Sweet Tea': '🍹',
    'Porridge': '🥣',
    'Candy Apple': '🍎',
    'Spaghetti': '🍝',
    'Corndog': '🌽'
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Recipe Categories
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Explore all recipe categories in Grow a Garden. Each category contains unique dishes with different ingredients and cooking methods.
          </p>
        </div>

        {/* 统计信息 */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center space-x-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {categories.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Categories
              </div>
            </div>
            <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {recipesData.recipes ? recipesData.recipes.length : 0}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Total Recipes
              </div>
            </div>
          </div>
        </div>

        {/* 分类网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => {
            // 处理分类数据，支持新旧数据结构
            const categoryName = typeof category === 'string' ? category : category.name;
            const categorySlug = typeof category === 'string' ? category : category.slug;
            const categoryRecipes = getRecipesByCategory(recipesData, categoryName);
            const recipeCount = categoryRecipes.length;
            
            return (
              <Link
                key={typeof category === 'string' ? category : category.id}
                href={`/categories/${createCategorySlug(categorySlug || categoryName)}`}
                className="group block p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-600 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
              >
                <div className="text-center">
                  {/* 分类图标 */}
                  <div className="w-20 h-20 mx-auto mb-4 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center group-hover:bg-green-200 dark:group-hover:bg-green-800 transition-colors">
                    <span className="text-4xl">
                      {categoryIcons[categoryName] || '🍽️'}
                    </span>
                  </div>
                  
                  {/* 分类名称 */}
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    {categoryName}
                  </h3>
                  
                  {/* 食谱数量 */}
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {recipeCount} {recipeCount === 1 ? 'Recipe' : 'Recipes'}
                  </p>
                  
                  {/* 查看按钮 */}
                  <div className="inline-flex items-center text-green-600 dark:text-green-400 font-medium group-hover:text-green-700 dark:group-hover:text-green-300 transition-colors">
                    View Recipes
                    <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>


      </div>
    </div>
  );
}
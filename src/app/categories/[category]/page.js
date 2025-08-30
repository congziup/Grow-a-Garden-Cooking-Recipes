'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import RecipeList from '@/components/RecipeList';
import { getRecipesByCategory, getAllRarities } from '@/utils/recipeUtils';
import { getCategorySEO } from '@/utils/seoUtils';
import { findCategoryBySlug, createCategorySlugMaps } from '@/utils/slugUtils';
import BackButton from '@/components/BackButton';

export default function CategoryPage() {
  const params = useParams();
  const categorySlug = params.category; // 保留原始slug参数
  const [recipesData, setRecipesData] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [actualCategory, setActualCategory] = useState(''); // 实际的分类名称
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // 监听滚动事件，显示/隐藏返回顶部按钮
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 返回顶部功能
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/recipes.json');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setRecipesData(data);
        
        // 解码分类slug
        const decodedSlug = decodeURIComponent(categorySlug);
        
        // 获取该分类的食谱
        const categoryRecipes = getRecipesByCategory(data, decodedSlug);
        setRecipes(categoryRecipes);
        
        // 从新的数据结构中获取实际的分类名称
        const category = data.categories?.find(cat => 
          cat.slug === decodedSlug || cat.name === decodedSlug || cat.id === decodedSlug
        );
        
        if (category) {
          setActualCategory(category.name);
        } else {
          // 如果找不到分类，使用slug转换为名称作为后备方案
          const categoryNames = data.categories?.map(cat => cat.name) || [];
          const { slugToCategoryMap } = createCategorySlugMaps(categoryNames);
          const actualCategoryName = findCategoryBySlug(decodedSlug, slugToCategoryMap);
          setActualCategory(actualCategoryName);
        }
        
      } catch (err) {
        console.error('Error loading recipes:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [categorySlug]);

  // 获取该分类下的所有稀有度
  const rarities = useMemo(() => {
    if (!recipesData) return [];
    const categoryRarities = new Set();
    recipes.forEach(recipe => {
      // 处理稀有度数据，支持新旧数据结构
      let rarityName = recipe.rarity;
      if (recipe.rarityId && recipesData.rarities) {
        const rarityObj = recipesData.rarities.find(r => r.id === recipe.rarityId);
        rarityName = rarityObj?.name || recipe.rarityId;
      }
      if (rarityName) {
        categoryRarities.add(rarityName);
      }
    });
    return Array.from(categoryRarities).sort();
  }, [recipes, recipesData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {actualCategory || decodeURIComponent(categorySlug)} Recipes
            </h1>
            <div className="flex flex-col items-center mt-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400 text-lg">Loading delicious recipes...</p>
              <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Please wait a moment</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Loading Failed</h2>
              <p className="text-red-600 dark:text-red-400 mb-6">{error}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => window.location.reload()}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Reload
                </button>
                <Link
                  href="/"
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors font-medium"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 生成SEO信息
  const seoData = getCategorySEO(actualCategory || decodeURIComponent(categorySlug), recipes.length);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {actualCategory} Recipes
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-6">
            {seoData.description}
          </p>
          

        </div>

        {/* Recipe List */}
        <RecipeList 
          recipes={recipes}
          categories={[actualCategory]}
          rarities={rarities}
          recipesData={recipesData}
          showCategoryFilter={false}
          showSorting={false}
          title=""
        />

        {/* Navigation Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
          <BackButton className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors font-medium">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Go Back
          </BackButton>
          <Link
            href="/recipes"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-medium"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
            </svg>
            Browse All Categories
          </Link>
        </div>

        {/* 返回顶部按钮 */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg transition-all duration-300 flex items-center justify-center z-50"
            aria-label="Back to top"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
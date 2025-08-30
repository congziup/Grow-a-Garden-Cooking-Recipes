'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Head from 'next/head';
import RecipeList, { RecipeListStats } from '@/components/RecipeList';
import { getRecipesByRarity, getAllRarities, generateRecipeId } from '@/utils/recipeUtils';
import { getRaritySEO } from '@/utils/seoUtils';



/**
 * 食谱稀有度页面组件
 * @returns {JSX.Element} 食谱稀有度页面
 */
export default function RarityPage() {
  const params = useParams();
  const rarity = decodeURIComponent(params.rarity);
  const [recipesData, setRecipesData] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchRecipes() {
      try {
        setLoading(true);
        const response = await fetch('/recipes.json');
        if (!response.ok) {
          throw new Error('Failed to fetch recipes');
        }
        const data = await response.json();
        setRecipesData(data);
        
        // 获取指定稀有度的食谱
        const rarityRecipes = getRecipesByRarity(data, rarity);
        setRecipes(rarityRecipes);
      } catch (err) {
        console.error('Error fetching recipes:', err);
        setError('Failed to load recipe data, please try again later');
      } finally {
        setLoading(false);
      }
    }

    fetchRecipes();
  }, [rarity]);



  // 计算分类数据
  const categories = useMemo(() => {
    if (!recipes.length) return [];
    const categorySet = new Set();
    recipes.forEach(recipe => {
      // 处理分类数据，支持新旧数据结构
      let categoryName = recipe.category;
      if (recipe.categoryId && recipesData?.categories) {
        const categoryObj = recipesData.categories.find(cat => cat.id === recipe.categoryId);
        categoryName = categoryObj?.name || recipe.categoryId;
      }
      if (categoryName) {
        categorySet.add(categoryName);
      }
    });
    return Array.from(categorySet).sort();
  }, [recipes, recipesData]);

  // 生成SEO信息
  const seoInfo = useMemo(() => {
    return getRaritySEO(rarity, recipes.length, categories);
  }, [rarity, recipes.length, categories]);

  // 获取稀有度颜色样式
  const getRarityColor = (rarity) => {
    const rarityColors = {
      'Very Common': 'bg-gray-100 text-gray-800 border-gray-300',
      'Common': 'bg-green-100 text-green-800 border-green-300',
      'Uncommon': 'bg-blue-100 text-blue-800 border-blue-300',
      'Rare': 'bg-purple-100 text-purple-800 border-purple-300',
      'Very Rare': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'Legendary': 'bg-red-100 text-red-800 border-red-300'
    };
    return rarityColors[rarity] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const rarityColorClass = getRarityColor(rarity);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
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
            <p className="text-red-600 dark:text-red-400">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{seoInfo?.title || `${rarity} Rarity Recipes`}</title>
        <meta name="description" content={seoInfo?.description || `Explore all ${rarity} rarity recipes`} />
        <meta name="keywords" content={seoInfo?.keywords || `Grow a Garden, ${rarity}, recipes`} />
      </Head>
      <div className="min-h-screen bg-white dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {seoInfo?.title || `${rarity} Rarity Recipes`}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            {seoInfo?.description || `Explore all ${rarity} rarity recipes, ${recipes.length} recipes in total`}
          </p>
        </div>

        {/* Statistics */}
        <RecipeListStats 
          stats={{
            totalRecipes: recipes.length,
            totalCategories: categories.length,
            totalRarities: 1
          }} 
        />



        {/* Recipe List */}
        <RecipeList 
          recipes={recipes}
          categories={categories}
          rarities={[rarity]}
          recipesData={recipesData}
          showRarityFilter={false}
        />


      </div>
    </div>
    </>
  );
}
'use client';

import { useState, useEffect, useMemo } from 'react';
import RecipeList, { RecipeListStats } from '@/components/RecipeList';
import { getAllRecipesWithIds, getAllCategories, getAllRarities } from '@/utils/recipeUtils';
import Link from 'next/link';

/**
 * 食谱汇总页面组件
 * @returns {JSX.Element} 食谱汇总页面
 */
export default function RecipesPage() {
  const [recipesData, setRecipesData] = useState(null);
  const [allRecipes, setAllRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 获取食谱数据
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
        
        // 获取所有带ID的食谱
        const allRecipesWithIds = getAllRecipesWithIds(data);
        setAllRecipes(allRecipesWithIds);
      } catch (err) {
        console.error('Error fetching recipes:', err);
        setError('Failed to load recipe data, please try again later');
      } finally {
        setLoading(false);
      }
    }

    fetchRecipes();
  }, []);

  // 获取所有分类
  const categories = useMemo(() => {
    return recipesData ? getAllCategories(recipesData) : [];
  }, [recipesData]);

  // 获取所有稀有度
  const rarities = useMemo(() => {
    return recipesData ? getAllRarities(recipesData) : [];
  }, [recipesData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading recipes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">{error}</div>
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            All Grow a Garden Recipes & Ingredients | The Complete List
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            The ultimate list of all recipes in Grow a Garden. Browse every dish by category and rarity, and find the ingredients you need to cook them all.
          </p>
        </div>

        {/* Statistics */}
        <RecipeListStats 
          stats={{
            totalRecipes: allRecipes.length,
            totalCategories: categories.length,
            totalRarities: rarities.length
          }} 
        />



        {/* Recipe List */}
        <RecipeList
          recipes={allRecipes}
          categories={categories}
          rarities={rarities}
          recipesData={recipesData}
          title="Recipe List"
          emptyMessage="No recipes found matching your criteria. Try adjusting your search terms or filter options."
        />


      </div>
    </div>
  );
}
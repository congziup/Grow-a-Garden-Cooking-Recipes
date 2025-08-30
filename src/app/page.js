'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import StatsSection from '@/components/StatsSection';
import CategoryFilter from '@/components/CategoryFilter';
import RecipeCard from '@/components/RecipeCard';
import AboutSection from '@/components/AboutSection';
import { 
  getAllCategories, 
  filterRecipesByCategory, 
  getAllRecipesFlat,
  getAllRecipesWithIds,
  getRecipeStats
} from '@/utils/recipeUtils';

/**
 * 主页面组件
 * 展示应用的欢迎页面和基本信息
 */
export default function Home() {
  const [recipesData, setRecipesData] = useState(null);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  // 加载食谱数据
  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const response = await fetch('/recipes.json');
        const data = await response.json();
        setRecipesData(data);
        setFilteredRecipes(getAllRecipesFlat(data));
        setLoading(false);
      } catch (error) {
        console.error('Error loading recipes:', error);
        setLoading(false);
      }
    };

    loadRecipes();
  }, []);

  // 处理筛选逻辑
  useEffect(() => {
    if (!recipesData) return;

    // 获取筛选后的食谱（包含ID）
    const allRecipesWithIds = getAllRecipesWithIds(recipesData);
    let recipes = allRecipesWithIds;
    
    // 按类别筛选
    if (selectedCategory !== 'all') {
      recipes = filterRecipesByCategory(recipesData, selectedCategory);
    }
    
    setFilteredRecipes(recipes);
  }, [recipesData, selectedCategory]);

  // 处理食谱卡片点击
  const handleRecipeClick = (recipe) => {
    console.log('Recipe clicked:', recipe);
    // 这里可以添加跳转到详情页的逻辑
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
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
          <p className="text-red-600 dark:text-red-400 mb-4">Error loading recipes data</p>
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
  const stats = getRecipeStats(recipesData);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      {/* Statistics Section */}
      <StatsSection />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Category Filter */}
        <CategoryFilter 
          recipesData={recipesData}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Featured Recipes Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Featured Recommended Recipes
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Representative recipes from each category, quickly understand the culinary world in the game
            </p>
          </div>

          {/* Recipe Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredRecipes.slice(0, 6).map((recipe, index) => (
              <RecipeCard 
                key={recipe.id || `${recipe.categoryId || recipe.category}-${recipe.rarityId || recipe.rarity}-${index}`}
                recipe={recipe}
                categoryIndex={index}
                onClick={handleRecipeClick}
                recipesData={recipesData}
              />
            ))}
          </div>

          {/* View All Recipes Button */}
          <div className="text-center">
            <Link href="/recipes" className="inline-block bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5">
              View All Recipes
            </Link>
          </div>
        </div>
      </div>

      {/* About Section */}
      <AboutSection />
    </main>
  );
}
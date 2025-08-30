'use client';

import Link from 'next/link';
import { generateRecipeId, generateRecipeName } from '@/utils/recipeUtils';

/**
 * Recipe card component
 * Displays detailed information for a single recipe, matching design specifications
 */
export default function RecipeCard({ recipe, categoryIndex = 0, onClick, recipesData = null }) {
  // Rarity color mapping
  const getRarityColor = (rarity) => {
    const colors = {
      'Very Common': 'bg-gray-500',
      'Common': 'bg-green-500',
      'Uncommon': 'bg-blue-500',
      'Rare': 'bg-purple-500',
      'Legendary': 'bg-orange-500',
      'Mythical': 'bg-red-500',
      'Divine': 'bg-yellow-500',
      'Prismatic': 'bg-pink-500',
      'Transcendent': 'bg-indigo-500'
    };
    return colors[rarity] || 'bg-gray-500';
  };



  // Handle ingredient display
  const getIngredientsDisplay = (ingredients) => {
    if (!ingredients || ingredients.length === 0) return [];
    
    const displayIngredients = ingredients.slice(0, 3);
    const hasMore = ingredients.length > 3;
    
    return { displayIngredients, hasMore, totalCount: ingredients.length };
  };

  const { displayIngredients, hasMore, totalCount } = getIngredientsDisplay(recipe.ingredients);
  // 获取显示用的分类和稀有度名称
  const getCategoryName = () => {
    if (recipe.category) return recipe.category;
    if (recipe.categoryId && recipesData?.categories) {
      const category = recipesData.categories.find(cat => cat.id === recipe.categoryId);
      return category?.name || recipe.categoryId;
    }
    return 'Unknown';
  };
  
  const getRarityName = () => {
    if (recipe.rarity) return recipe.rarity;
    if (recipe.rarityId && recipesData?.rarities) {
      const rarity = recipesData.rarities.find(r => r.id === recipe.rarityId);
      return rarity?.name || recipe.rarityId;
    }
    return 'Common';
  };
  
  const categoryName = getCategoryName();
  const rarityName = getRarityName();
  const rarityColorClass = getRarityColor(rarityName);
  const recipeId = recipe.id || generateRecipeId(categoryName, categoryIndex);

  return (
    <Link href={`/recipes/${recipeId}`} className="block">
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 sm:p-6 md:p-8 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-gray-300 dark:hover:border-gray-600 cursor-pointer">
      {/* Top labels */}
      <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-6">
        <span className="inline-flex items-center px-2 py-1 sm:px-3 rounded-full text-xs sm:text-sm font-medium bg-green-600 text-white border border-green-600 hover:bg-green-700 dark:bg-green-700 dark:text-white dark:border-green-700 dark:hover:bg-green-600 transition-colors">
          {categoryName}
        </span>
        <span className={`px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 text-white text-xs sm:text-sm font-semibold rounded-full ${rarityColorClass}`}>
          {rarityName}
        </span>
      </div>

      {/* Recipe title */}
      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 md:mb-5 leading-tight">
        {generateRecipeName(recipe)}
      </h3>

      {/* Required ingredient count */}
      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 md:mb-5 font-medium">
        Required {totalCount} ingredient{totalCount !== 1 ? 's' : ''}
      </p>

      {/* Ingredient list */}
      <div className="mb-4 sm:mb-6 md:mb-8 flex-grow">
        {displayIngredients.map((ingredient, index) => (
          <div key={index} className="flex items-center mb-2 sm:mb-3">
            <span className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full mr-3 sm:mr-4"></span>
            <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium">{ingredient}</span>
          </div>
        ))}
        {hasMore && (
          <div className="flex items-center">
            <span className="w-2 h-2 sm:w-3 sm:h-3 bg-gray-300 dark:bg-gray-600 rounded-full mr-3 sm:mr-4"></span>
            <span className="text-sm sm:text-base text-gray-400 dark:text-gray-500 font-medium">{totalCount - 3} more ingredient{totalCount - 3 !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

        {/* View details button - fixed at bottom */}
         <div className="flex items-center justify-between w-full text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200 mt-auto py-2 border-t border-gray-100 dark:border-gray-700 pt-3 sm:pt-4 md:pt-6">
           <span className="text-sm sm:text-base font-medium">Click for details</span>
           <span className="text-base sm:text-lg">→</span>
         </div>
       </div>
     </Link>
   );
}
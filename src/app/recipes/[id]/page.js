import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getRecipeById, getRarityColor, getRecipesByCategory, getRecipesByRarity, generateRecipeId, generateRecipeName, getIngredientInfo, getDifficultyColor, getRecipeCookingInfo, getRarityInfo, getRecipeRewardInfo } from '@/utils/recipeUtils';
import { getRecipeDetailSEO } from '@/utils/seoUtils';
import BackButton from '@/components/BackButton';

/**
 * 获取食谱数据
 * @returns {Object} 食谱数据对象
 */
async function getRecipesData() {
  try {
    const response = await fetch('http://localhost:3000/recipes.json', {
      cache: 'no-store'
    });
    if (!response.ok) {
      throw new Error('Failed to fetch recipes');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching recipes:', error);
    return { recipes: [] };
  }
}

/**
 * 食谱详情页面组件
 * @param {Object} props - 组件属性
 * @param {Object} props.params - 路由参数
 * @param {string} props.params.id - 食谱ID
 * @returns {JSX.Element} 食谱详情页面
 */
export default async function RecipeDetailPage({ params }) {
  const { id } = params;
  const recipesData = await getRecipesData();
  const recipe = getRecipeById(recipesData, id);

  // 如果食谱不存在，返回404页面
  if (!recipe) {
    notFound();
  }

  // 支持新旧数据结构
  const recipeRarity = recipe.rarity || (recipe.rarityId && recipesData.rarities ? recipesData.rarities.find(r => r.id === recipe.rarityId)?.name : 'Common');
  const recipeCategory = recipe.category || (recipe.categoryId && recipesData.categories ? recipesData.categories.find(c => c.id === recipe.categoryId)?.name : 'Unknown');
  
  const rarityColorClass = getRarityColor(recipeRarity);
  
  // 获取相关推荐食谱
  const relatedByCategory = getRecipesByCategory(recipesData, recipeCategory)
    .filter(r => r.id !== recipe.id)
    .slice(0, 3);
  const relatedByRarity = getRecipesByRarity(recipesData, recipeRarity)
    .filter(r => r.id !== recipe.id && !relatedByCategory.find(rc => rc.id === r.id))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          


        {/* Recipe Details Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          {/* Header Information */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                  {generateRecipeName(recipe)}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {getRecipeDetailSEO(recipe).description}
                </p>
                <div className="flex items-center gap-3">
                  <Link 
                    href={`/rarity/${encodeURIComponent(recipeRarity)}`}
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${rarityColorClass} dark:bg-opacity-20 dark:border-opacity-30 hover:shadow-md transition-all duration-200 cursor-pointer`}
                  >
                    {recipeRarity}
                  </Link>
                  <Link 
                    href={`/categories/${encodeURIComponent(recipeCategory)}`}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-300 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700 dark:hover:bg-blue-800 transition-colors"
                  >
                    {recipeCategory}
                  </Link>
                </div>
              </div>

            </div>
          </div>

          {/* Ingredients List */}
          <div className="p-6 mb-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Required Ingredients
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
              {recipe.ingredients.map((ingredient, index) => {
                const ingredientInfo = getIngredientInfo(ingredient);
                const rarityColorClass = getRarityColor(ingredientInfo.rarity);
                const difficultyColorClass = getDifficultyColor(ingredientInfo.difficulty);
                
                return (
                  <div 
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-600 p-5 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    {/* Ingredient name and rarity */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {ingredient}
                      </h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${rarityColorClass} dark:bg-opacity-20 dark:border-opacity-30`}>
                        {ingredientInfo.rarity}
                      </span>
                    </div>
                    
                    {/* Growing difficulty */}
                    <div className="flex items-center mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">Growing Difficulty:</span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${difficultyColorClass}`}>
                        {ingredientInfo.difficulty}
                      </span>
                    </div>
                    
                    {/* Obtain method */}
                    <div className="mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Obtain Method: </span>
                      <span className="text-sm text-gray-900 dark:text-gray-100">{ingredientInfo.obtainMethod}</span>
                    </div>
                    
                    {/* Growth time */}
                    <div className="mb-3">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Growth Time: </span>
                      <span className="text-sm text-gray-900 dark:text-gray-100 font-medium">{ingredientInfo.growthTime}</span>
                    </div>
                    

                  </div>
                );
              })}
            </div>
          </div>

          {/* Cooking Steps */}
          <div className="p-6 bg-white dark:bg-gray-800 mb-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Cooking Steps
            </h2>
            {(() => {
              const cookingInfo = getRecipeCookingInfo(recipe, recipesData);
              return (
                <div className="space-y-6">
                  {/* Cooking time and experience */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-gray-600 dark:text-gray-400">Estimated Cooking Time</span>
                      <span className="font-medium text-gray-900 dark:text-white">{cookingInfo.cookingTime}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-gray-600 dark:text-gray-400">Estimated Experience</span>
                      <span className="font-medium text-green-600 dark:text-green-400">{cookingInfo.estimatedXP} XP</span>
                    </div>
                  </div>

                  {/* Cooking steps */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Cooking Process</h3>
                    <div className="space-y-3">
                      {cookingInfo.steps.map((step, index) => (
                        <div key={index} className="flex items-start space-x-3 sm:space-x-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-xl border-l-4 border-blue-400 hover:shadow-md transition-all duration-200">
                          <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                            {index + 1}
                          </div>
                          <p className="text-sm sm:text-base text-gray-700 dark:text-gray-200 leading-relaxed font-medium">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Success tips */}
                  <div className="bg-green-50 dark:bg-green-900 dark:bg-opacity-30 rounded-lg p-4 border-l-4 border-green-400">
                    <h3 className="text-lg font-medium text-green-800 dark:text-green-200 mb-2">🎯 Success Tips</h3>
                    <ul className="space-y-1">
                      {cookingInfo.successTips.map((tip, index) => (
                        <li key={index} className="text-green-700 dark:text-green-300 text-sm">
                          • {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Special requirements */}
                  {cookingInfo.specialRequirements.length > 0 && (
                    <div className="bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-30 rounded-lg p-4 border-l-4 border-yellow-400">
                      <h3 className="text-lg font-medium text-yellow-800 dark:text-yellow-200 mb-2">⚠️ Special Requirements</h3>
                      <ul className="space-y-1">
                        {cookingInfo.specialRequirements.map((req, index) => (
                          <li key={index} className="text-yellow-700 dark:text-yellow-300 text-sm">
                            • {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Recipe Information */}
          <div className="p-6 bg-gray-50 dark:bg-gray-700 mb-2">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Recipe Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Category</span>
                <span className="font-medium text-gray-900 dark:text-white">{recipeCategory}</span>
              </div>
              <div className="col-span-1 md:col-span-2 p-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border-2 border-gray-200 dark:border-gray-600 shadow-lg">
                {(() => {
                  const rarityInfo = getRarityInfo(recipeRarity);
                  return (
                    <div className="space-y-3">
                      {/* Rarity title */}
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400 font-medium">Rarity Level</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">{rarityInfo.icon}</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-bold ${getRarityColor(recipeRarity)}`}>
                            {rarityInfo.name} ({recipeRarity})
                          </span>
                        </div>
                      </div>
                      
                      {/* Rarity description */}
                      <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                          {rarityInfo.description}
                        </p>
                        
                        {/* Rarity attributes */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Drop Rate:</span>
                            <span className="font-medium text-gray-700 dark:text-gray-300">{rarityInfo.dropRate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Sell Price:</span>
                            <span className="font-medium text-gray-700 dark:text-gray-300">{rarityInfo.sellPrice}</span>
                          </div>
                        </div>
                        
                        {/* Rarity benefits */}
                        {rarityInfo.benefits.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                            <div className="flex flex-wrap gap-1">
                              {rarityInfo.benefits.map((benefit, index) => (
                                <span key={index} className="inline-block px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-md">
                                  {benefit}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
              <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Ingredients Count</span>
                <span className="font-medium text-gray-900 dark:text-white">{recipe.ingredients.length} items</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Recipe ID</span>
                <span className="font-medium text-gray-900 dark:text-white font-mono text-sm">{recipe.id}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reward Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden mt-8">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              🎁 Reward Information
            </h2>
            {(() => {
              const rewardInfo = getRecipeRewardInfo(recipe, recipesData);
              return (
                <div className="space-y-6">
                  {/* Base rewards */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Base Rewards</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="flex justify-between items-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 dark:bg-opacity-30 rounded-xl border border-yellow-200 dark:border-yellow-700 shadow-md hover:shadow-lg transition-all duration-200">
                          <span className="text-yellow-700 dark:text-yellow-300 font-semibold">💰 Coins</span>
                          <span className="font-bold text-yellow-800 dark:text-yellow-200 text-lg">{rewardInfo.baseRewards.coins}</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 dark:bg-opacity-30 rounded-xl border border-blue-200 dark:border-blue-700 shadow-md hover:shadow-lg transition-all duration-200">
                          <span className="text-blue-700 dark:text-blue-300 font-semibold">⭐ Experience</span>
                          <span className="font-bold text-blue-800 dark:text-blue-200 text-lg">{rewardInfo.baseRewards.xp} XP</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900 dark:to-emerald-900 dark:bg-opacity-30 rounded-xl border border-green-200 dark:border-green-700 shadow-md hover:shadow-lg transition-all duration-200">
                          <span className="text-green-700 dark:text-green-300 font-semibold">⚡ Energy</span>
                          <span className="font-bold text-green-800 dark:text-green-200 text-lg">{rewardInfo.baseRewards.energy}</span>
                        </div>
                      </div>
                  </div>

                  {/* Special rewards */}
                  {rewardInfo.specialRewards.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Special Rewards</h3>
                      <div className="bg-purple-50 dark:bg-purple-900 dark:bg-opacity-30 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
                        <div className="flex flex-wrap gap-2">
                          {rewardInfo.specialRewards.map((reward, index) => (
                            <span key={index} className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-800 text-purple-800 dark:text-purple-200 text-sm rounded-full font-medium">
                              ✨ {reward}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Best uses */}
                  {rewardInfo.bestUses.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Best Uses</h3>
                      <div className="bg-indigo-50 dark:bg-indigo-900 dark:bg-opacity-30 rounded-lg p-4 border border-indigo-200 dark:border-indigo-700">
                        <ul className="space-y-2">
                          {rewardInfo.bestUses.map((use, index) => (
                            <li key={index} className="flex items-center text-indigo-700 dark:text-indigo-300">
                              <span className="mr-2">🎯</span>
                              <span className="text-sm">{use}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Market value */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Market Value</h3>
                    <div className="grid grid-cols-1 gap-3 sm:gap-4">
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Price Range:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{rewardInfo.marketValue.min}-{rewardInfo.marketValue.max} Coins</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Market Demand:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{rewardInfo.marketValue.demand}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Price Stability:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{rewardInfo.marketValue.stability}</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-orange-50 dark:bg-orange-900 dark:bg-opacity-30 rounded-lg p-4 border border-orange-200 dark:border-orange-700">
                        <h4 className="font-medium text-orange-800 dark:text-orange-200 mb-2">💡 Selling Advice</h4>
                        <p className="text-sm text-orange-700 dark:text-orange-300">{rewardInfo.sellRecommendation}</p>
                      </div>
                    </div>
                  </div>

                  {/* Crafting tips */}
                  {rewardInfo.tips.length > 0 && (
                    <div className="bg-cyan-50 dark:bg-cyan-900 dark:bg-opacity-30 rounded-lg p-4 border border-cyan-200 dark:border-cyan-700">
                      <h3 className="text-lg font-medium text-cyan-800 dark:text-cyan-200 mb-3">💭 Crafting Tips</h3>
                      <ul className="space-y-1">
                        {rewardInfo.tips.map((tip, index) => (
                          <li key={index} className="text-cyan-700 dark:text-cyan-300 text-sm">
                            • {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>

        {/* Related Recommendations */}
        {(relatedByCategory.length > 0 || relatedByRarity.length > 0) && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Related Recommendations
            </h2>
            
            {/* Same Category Recommendations */}
            {relatedByCategory.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
                  More {recipeCategory} Recipes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedByCategory.map((relatedRecipe, index) => {
                    // 使用食谱自带的ID，如果没有则生成一个
                    const recipeId = relatedRecipe.id || generateRecipeId(recipeCategory, index + 1);
                    const relatedRarityColor = getRarityColor(relatedRecipe.rarity);
                    return (
                      <Link
                        key={recipeId}
                        href={`/recipes/${recipeId}`}
                        className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 border border-gray-200 dark:border-gray-700"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${relatedRarityColor}`}>
                            {typeof relatedRecipe.rarity === 'string' ? relatedRecipe.rarity : relatedRecipe.rarity?.name || 'Common'}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {relatedRecipe.ingredients.length} ingredients
                          </span>
                        </div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                          {typeof relatedRecipe.category === 'string' ? relatedRecipe.category : relatedRecipe.category?.name || 'Unknown'} Recipe
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {relatedRecipe.ingredients.slice(0, 3).join(', ')}
                          {relatedRecipe.ingredients.length > 3 && '...'}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
            
            {/* Same Rarity Recommendations */}
            {relatedByRarity.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
                  More {recipeRarity} Recipes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedByRarity.map((relatedRecipe, index) => {
                    // 使用食谱自带的ID，如果没有则生成一个
                    const relatedCategoryName = typeof relatedRecipe.category === 'string' ? relatedRecipe.category : relatedRecipe.category?.name || 'Unknown';
                    const relatedRarityName = typeof relatedRecipe.rarity === 'string' ? relatedRecipe.rarity : relatedRecipe.rarity?.name || 'Common';
                    const recipeId = relatedRecipe.id || generateRecipeId(relatedCategoryName, index + 1);
                    const relatedRarityColor = getRarityColor(relatedRarityName);
                    return (
                      <Link
                        key={recipeId}
                        href={`/recipes/${recipeId}`}
                        className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 border border-gray-200 dark:border-gray-700"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${relatedRarityColor}`}>
                            {relatedRarityName}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {relatedRecipe.ingredients.length} ingredients
                          </span>
                        </div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                          {relatedCategoryName} Recipe
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {relatedRecipe.ingredients.slice(0, 3).join(', ')}
                          {relatedRecipe.ingredients.length > 3 && '...'}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <BackButton className="inline-flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Go Back
          </BackButton>
          <Link
            href="/recipes"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0l-4-4m4 4l-4 4" />
            </svg>
            Browse All Recipes
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
}

/**
 * 生成页面元数据
 * @param {Object} props - 组件属性
 * @param {Object} props.params - 路由参数
 * @returns {Object} 页面元数据
 */
export async function generateMetadata({ params }) {
  const { id } = params;
  const recipesData = await getRecipesData();
  const recipe = getRecipeById(recipesData, id);

  if (!recipe) {
    return {
      title: 'Recipe Not Found - Grow a Garden Cooking Recipes',
      description: 'Sorry, the recipe you are looking for does not exist.'
    };
  }

  const seoData = getRecipeDetailSEO(recipe);

  return {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords,
    openGraph: {
      title: seoData.title,
      description: seoData.description,
      type: 'article',
      siteName: 'Grow a Garden Cooking Recipes'
    },
    twitter: {
      card: 'summary_large_image',
      title: seoData.title,
      description: seoData.description
    }
  };
}
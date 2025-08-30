'use client';

import { useState, useMemo, useEffect } from 'react';
import RecipeCard from './RecipeCard';
import { generateRecipeId } from '@/utils/idUtils';

/**
 * 通用食谱列表组件
 * 支持搜索、分类筛选、稀有度筛选和排序功能
 * @param {Object} props - 组件属性
 * @param {Array} props.recipes - 食谱数据数组
 * @param {string} props.title - 列表标题
 * @param {string} props.emptyMessage - 无数据时的提示信息
 * @param {boolean} props.showSearch - 是否显示搜索框
 * @param {boolean} props.showCategoryFilter - 是否显示分类筛选
 * @param {boolean} props.showRarityFilter - 是否显示稀有度筛选
 * @param {boolean} props.showSorting - 是否显示排序选项
 * @param {Array} props.availableCategories - 可用的分类列表
 * @param {Array} props.availableRarities - 可用的稀有度列表
 * @param {string} props.className - 额外的CSS类名
 * @returns {JSX.Element} 食谱列表组件
 */
export default function RecipeList({
  recipes = [],
  categories = [],
  rarities = [],
  recipesData = null,
  title = 'Recipe List',
  emptyMessage = 'No recipes available',
  showSearch = true,
  showCategoryFilter = true,
  showRarityFilter = true,
  showSorting = true,
  className = ''
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRarity, setSelectedRarity] = useState('all');
  const [sortBy, setSortBy] = useState('name'); // name, rarity, category, ingredients
  const [sortOrder, setSortOrder] = useState('asc'); // asc, desc
  const [currentPage, setCurrentPage] = useState(1); // 当前页码

  // 分页配置
  const ITEMS_PER_PAGE = 12;

  // 筛选和排序后的食谱列表
  const filteredAndSortedRecipes = useMemo(() => {
    let filtered = recipes;

    // 搜索筛选
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(recipe => {
        // 处理分类数据，支持新旧数据结构
        let categoryName = recipe.category;
        if (recipe.categoryId && recipesData?.categories) {
          const categoryObj = recipesData.categories.find(cat => cat.id === recipe.categoryId);
          categoryName = categoryObj?.name || recipe.categoryId;
        }
        
        return (
          (categoryName && categoryName.toLowerCase().includes(searchLower)) ||
          recipe.ingredients.some(ingredient => 
            ingredient.toLowerCase().includes(searchLower)
          )
        );
      });
    }

    // 分类筛选
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(recipe => {
        // 处理分类数据，支持新旧数据结构
        let categoryName = recipe.category;
        if (recipe.categoryId && recipesData?.categories) {
          const categoryObj = recipesData.categories.find(cat => cat.id === recipe.categoryId);
          categoryName = categoryObj?.name || recipe.categoryId;
        }
        return categoryName === selectedCategory;
      });
    }

    // 稀有度筛选
    if (selectedRarity !== 'all') {
      filtered = filtered.filter(recipe => {
        // 处理稀有度数据，支持新旧数据结构
        let rarityName = recipe.rarity;
        if (recipe.rarityId && recipesData?.rarities) {
          const rarityObj = recipesData.rarities.find(r => r.id === recipe.rarityId);
          rarityName = rarityObj?.name || recipe.rarityId;
        }
        return rarityName === selectedRarity;
      });
    }

    // 排序
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      // 处理分类数据，支持新旧数据结构
      const getCategoryName = (recipe) => {
        if (recipe.category) return recipe.category;
        if (recipe.categoryId && recipesData?.categories) {
          const categoryObj = recipesData.categories.find(cat => cat.id === recipe.categoryId);
          return categoryObj?.name || recipe.categoryId;
        }
        return '';
      };
      
      // 处理稀有度数据，支持新旧数据结构
      const getRarityName = (recipe) => {
        if (recipe.rarity) return recipe.rarity;
        if (recipe.rarityId && recipesData?.rarities) {
          const rarityObj = recipesData.rarities.find(r => r.id === recipe.rarityId);
          return rarityObj?.name || recipe.rarityId;
        }
        return '';
      };
      
      switch (sortBy) {
        case 'name':
          aValue = getCategoryName(a);
          bValue = getCategoryName(b);
          break;
        case 'rarity':
          // 稀有度排序：按稀有度等级排序
          const rarityOrder = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Divine', 'Transcendent'];
          aValue = rarityOrder.indexOf(getRarityName(a));
          bValue = rarityOrder.indexOf(getRarityName(b));
          break;
        case 'category':
          aValue = getCategoryName(a);
          bValue = getCategoryName(b);
          break;
        case 'ingredients':
          aValue = a.ingredients.length;
          bValue = b.ingredients.length;
          break;
        default:
          aValue = getCategoryName(a);
          bValue = getCategoryName(b);
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue);
        return sortOrder === 'asc' ? comparison : -comparison;
      } else {
        const comparison = aValue - bValue;
        return sortOrder === 'asc' ? comparison : -comparison;
      }
    });

    return filtered;
  }, [recipes, searchTerm, selectedCategory, selectedRarity, sortBy, sortOrder]);

  // 分页数据计算
  const paginatedRecipes = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedRecipes.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredAndSortedRecipes, currentPage]);

  // 总页数计算
  const totalPages = Math.ceil(filteredAndSortedRecipes.length / ITEMS_PER_PAGE);

  // 当筛选条件改变时，重置到第一页
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedRarity, sortBy, sortOrder]);

  /**
   * Handle sort change
   * @param {string} newSortBy - New sort field
   */
  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      // If clicking current sort field, toggle sort order
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // If new sort field, set to ascending
      setSortBy(newSortBy);
      setSortOrder('asc');
    }
  };

  /**
   * Reset all filter conditions
   */
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedRarity('all');
    setSortBy('name');
    setSortOrder('asc');
    setCurrentPage(1);
  };

  /**
   * 处理页码变化
   * @param {number} page - 目标页码
   */
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // 滚动到列表顶部
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* 标题和统计信息 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Found {filteredAndSortedRecipes.length} recipes
            {recipes.length !== filteredAndSortedRecipes.length && (
              <span className="text-sm ml-2">
                (filtered from {recipes.length})
              </span>
            )}
            {totalPages > 1 && (
              <span className="text-sm ml-2">
                • Page {currentPage} of {totalPages}
              </span>
            )}
          </p>
        </div>
        
        {/* 重置按钮 */}
        {(searchTerm || selectedCategory !== 'all' || selectedRarity !== 'all' || sortBy !== 'name' || sortOrder !== 'asc') && (
          <button
            onClick={resetFilters}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* 筛选和排序控件 */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        {/* 筛选状态指示器 */}
        {(searchTerm || selectedCategory !== 'all' || selectedRarity !== 'all') && (
          <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707v4.586a1 1 0 01-.293.707L9 19.414V13.414a1 1 0 00-.293-.707L2.293 6.293A1 1 0 012 5.586V4z" />
                </svg>
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Active Filters:</span>
                <div className="flex gap-2 flex-wrap">
                  {searchTerm && (
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                      Search: "{searchTerm}"
                    </span>
                  )}
                  {selectedCategory !== 'all' && (
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                      Category: {selectedCategory}
                    </span>
                  )}
                  {selectedRarity !== 'all' && (
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                      Rarity: {selectedRarity}
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 font-medium"
              >
                Clear All
              </button>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 搜索框 */}
          {showSearch && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Search Recipes
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Enter ingredient name or category..."
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 分类筛选 */}
          {showCategoryFilter && categories.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Recipe Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All Categories</option>
                {categories.map(category => {
                  // 支持新旧数据结构
                  const categoryName = typeof category === 'string' ? category : category.name;
                  const categoryKey = typeof category === 'string' ? category : category.id || category.name;
                  return (
                    <option key={categoryKey} value={categoryName}>
                      {categoryName}
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          {/* 稀有度筛选 */}
          {showRarityFilter && rarities.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Rarity Level
              </label>
              <select
                value={selectedRarity}
                onChange={(e) => setSelectedRarity(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All Rarities</option>
                {rarities.map(rarity => {
                  // 支持新旧数据结构
                  const rarityName = typeof rarity === 'string' ? rarity : rarity.name;
                  const rarityKey = typeof rarity === 'string' ? rarity : rarity.id || rarity.name;
                  return (
                    <option key={rarityKey} value={rarityName}>
                      {rarityName}
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          {/* 排序选项 */}
          {showSorting && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sort By
              </label>
              <div className="flex gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="name">Name</option>
                  <option value="rarity">Rarity</option>
                  <option value="category">Category</option>
                  <option value="ingredients">Ingredient Count</option>
                </select>
                <button
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-md transition-colors"
                  title={sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                >
                  {sortOrder === 'asc' ? '↑' : '↓'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 食谱列表 */}
      {filteredAndSortedRecipes.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedRecipes.map((recipe, index) => {
              const originalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
              
              // 处理分类数据，支持新旧数据结构
              let categoryName = recipe.category;
              if (recipe.categoryId && recipesData?.categories) {
                const categoryObj = recipesData.categories.find(cat => cat.id === recipe.categoryId);
                categoryName = categoryObj?.name || recipe.categoryId;
              }
              
              // 如果食谱已经有ID，直接使用；否则生成一个
              const recipeId = recipe.id || generateRecipeId(categoryName || recipe.categoryId || 'unknown', originalIndex + 1);
              
              return (
                <RecipeCard
                  key={recipe.id || `${categoryName || recipe.categoryId || 'unknown'}-${originalIndex}`}
                  recipe={{
                    ...recipe,
                    id: recipeId
                  }}
                  categoryIndex={originalIndex}
                  recipesData={recipesData}
                />
              );
            })}
          </div>

          {/* 分页控件 */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              {/* 首页按钮 */}
               <button
                 onClick={() => handlePageChange(1)}
                 disabled={currentPage === 1}
                 className="px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                 First
               </button>

               {/* 上一页按钮 */}
               <button
                 onClick={() => handlePageChange(currentPage - 1)}
                 disabled={currentPage === 1}
                 className="px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                 Previous
               </button>

              {/* 页码显示 */}
              <div className="flex items-center gap-1">
                {(() => {
                  const pages = [];
                  const showPages = 5; // 显示的页码数量
                  let startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
                  let endPage = Math.min(totalPages, startPage + showPages - 1);
                  
                  // 调整起始页，确保显示足够的页码
                  if (endPage - startPage + 1 < showPages) {
                    startPage = Math.max(1, endPage - showPages + 1);
                  }

                  for (let i = startPage; i <= endPage; i++) {
                    pages.push(
                      <button
                        key={i}
                        onClick={() => handlePageChange(i)}
                        className={`px-3 py-2 text-sm rounded-md transition-colors ${
                          i === currentPage
                            ? 'bg-green-600 text-white'
                            : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }`}
                      >
                        {i}
                      </button>
                    );
                  }
                  return pages;
                })()}
              </div>

              {/* 下一页按钮 */}
               <button
                 onClick={() => handlePageChange(currentPage + 1)}
                 disabled={currentPage === totalPages}
                 className="px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                 Next
               </button>

               {/* 末页按钮 */}
               <button
                 onClick={() => handlePageChange(totalPages)}
                 disabled={currentPage === totalPages}
                 className="px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                 Last
               </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-500 text-lg mb-4">
            {emptyMessage}
          </div>
          {(searchTerm || selectedCategory !== 'all' || selectedRarity !== 'all') && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * 食谱列表统计数据组件
 * 显示简洁的统计卡片
 * @param {Object} props - 组件属性
 * @param {Object} props.stats - 统计数据对象
 * @param {number} props.stats.totalRecipes - 食谱总数
 * @param {number} props.stats.totalCategories - 分类总数
 * @param {number} props.stats.totalRarities - 稀有度等级总数
 * @param {number} [props.stats.avgIngredients] - 平均食材数量（可选）
 * @returns {JSX.Element} 统计组件
 */
export function RecipeListStats({ stats = {} }) {
  const {
    totalRecipes = 0,
    totalCategories = 0,
    totalRarities = 0,
    avgIngredients = 0
  } = stats;

  return (
    <div className="flex justify-center mb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl">
        {/* 食谱总数 */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-4 text-center border border-green-200 dark:border-green-700/50">
          <div className="text-2xl font-bold text-green-700 dark:text-green-400 mb-1">
            {totalRecipes}
          </div>
          <div className="text-green-600 dark:text-green-300 text-sm">Total Recipes</div>
        </div>

        {/* 分类总数 */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-4 text-center border border-blue-200 dark:border-blue-700/50">
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-1">
            {totalCategories}
          </div>
          <div className="text-blue-600 dark:text-blue-300 text-sm">Categories</div>
        </div>

        {/* 稀有度等级 */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-4 text-center border border-purple-200 dark:border-purple-700/50">
          <div className="text-2xl font-bold text-purple-700 dark:text-purple-400 mb-1">
            {totalRarities}
          </div>
          <div className="text-purple-600 dark:text-purple-300 text-sm">Rarity Levels</div>
        </div>

        {/* 平均食材数量（可选） */}
        {avgIngredients > 0 && (
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg p-4 text-center border border-orange-200 dark:border-orange-700/50">
            <div className="text-2xl font-bold text-orange-700 dark:text-orange-400 mb-1">
              {avgIngredients}
            </div>
            <div className="text-orange-600 dark:text-orange-300 text-sm">Avg Ingredients</div>
          </div>
        )}
      </div>
    </div>
  );
}
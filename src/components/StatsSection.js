'use client';

import React from 'react';

/**
 * 统计数据展示组件
 * 显示食谱总数、分类数量、稀有度等级和食材类型等统计信息
 */
export default function StatsSection() {
  // 固定的统计数据
  const stats = {
    totalRecipes: 150,
    categoriesCount: 18,
    raritiesCount: 9,
    ingredientTypes: 120
  };

  return (
    <div className="bg-gradient-to-br from-green-400 via-green-500 to-orange-400 text-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 头部内容 */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <span className="text-5xl mr-4">🌱</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Grow a Garden</h1>
          </div>
          <p className="text-2xl md:text-3xl mb-4 font-medium">
            Cooking Recipes | All Recipes & Ingredients
          </p>
          <p className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            Discover the ultimate guide to all Grow a Garden recipes. Find<br />
            ingredients, cooking methods, and rarity levels for every dish in the<br />
            game.
          </p>
        </div>

        {/* 统计数据 */}
        <div className="flex justify-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">
            {/* 分类数量 */}
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/30 backdrop-blur-sm rounded-lg p-6 text-center border border-blue-300/30">
              <div className="text-3xl md:text-4xl font-bold mb-2 text-blue-100">
                {stats.categoriesCount}
              </div>
              <div className="text-sm md:text-base font-medium text-blue-200">
                Recipe Categories
              </div>
            </div>
            
            {/* 食谱总数 */}
            <div className="bg-gradient-to-br from-green-500/20 to-green-600/30 backdrop-blur-sm rounded-lg p-6 text-center border border-green-300/30">
              <div className="text-3xl md:text-4xl font-bold mb-2 text-green-100">
                {stats.totalRecipes}+
              </div>
              <div className="text-sm md:text-base font-medium text-green-200">
                Recipe Formulas
              </div>
            </div>
            
            {/* 食材类型 */}
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/30 backdrop-blur-sm rounded-lg p-6 text-center border border-purple-300/30">
              <div className="text-3xl md:text-4xl font-bold mb-2 text-purple-100">
                {stats.ingredientTypes}+
              </div>
              <div className="text-sm md:text-base font-medium text-purple-200">
                Ingredient Types
              </div>
            </div>
            
            {/* 稀有度等级 */}
            <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/30 backdrop-blur-sm rounded-lg p-6 text-center border border-orange-300/30">
              <div className="text-3xl md:text-4xl font-bold mb-2 text-orange-100">
                {stats.raritiesCount}
              </div>
              <div className="text-sm md:text-base font-medium text-orange-200">
                Rarity Levels
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
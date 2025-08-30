/**
 * SEO工具函数
 * 根据seo.md文档生成符合要求的页面标题和描述
 */

import { generateRecipeName } from './recipeUtils';

/**
 * 生成首页SEO信息
 * @returns {Object} SEO信息对象
 */
export function getHomepageSEO() {
  return {
    title: 'Grow a Garden Cooking Recipes | All Recipes & Ingredients',
    description: 'Discover all cooking recipes for the popular game Grow a Garden. Find ingredients, rarity, and crafting guides for every dish, from Soups to Smoothies.',
    keywords: 'Grow a Garden, cooking recipes, game recipes, ingredients, crafting guide, soups, smoothies, salads'
  };
}

/**
 * 生成分类页面SEO信息
 * @param {string} categoryName - 分类名称
 * @param {number} recipeCount - 该分类下的食谱数量
 * @returns {Object} SEO信息对象
 */
export function getCategorySEO(categoryName, recipeCount = 0) {
  return {
    title: `Grow a Garden ${categoryName} Recipes | ${categoryName} Dishes`,
    description: `Explore all the ${categoryName} recipes in Grow a Garden, including ingredient lists and rarity levels. Master every dish for your farm today!`,
    keywords: `Grow a Garden, ${categoryName}, recipes, cooking, ingredients, rarity, ${categoryName.toLowerCase()} dishes`
  };
}

/**
 * 生成食谱详情页面SEO信息
 * @param {Object} recipe - 食谱对象，包含rarity、category、ingredients等属性
 * @returns {Object} SEO信息对象
 */
export function getRecipeDetailSEO(recipe) {
  if (!recipe) {
    return {
      title: 'Recipe Not Found | Grow a Garden Cooking Recipes',
      description: 'The requested recipe could not be found. Browse our collection of Grow a Garden cooking recipes.',
      keywords: 'Grow a Garden, recipes, cooking, not found'
    };
  }

  const recipeName = generateRecipeName(recipe);
  const rarityLevel = recipe.rarity || 'Unknown';
  const category = recipe.category || 'Recipe';
  const ingredients = recipe.ingredients || [];
  const ingredientsList = ingredients.slice(0, 5).join(', ');
  
  return {
    title: `How to Make a ${recipeName} in Grow a Garden | ${rarityLevel} Recipe Guide`,
    description: `Learn how to craft the ${recipeName} in Grow a Garden with this easy guide. Find the exact ingredients and rarity details to create this ${rarityLevel} dish.`,
    keywords: `Grow a Garden, ${recipeName}, ${rarityLevel}, recipe guide, cooking, ${category}, ingredients, ${ingredientsList}`
  };
}

/**
 * 生成稀有度页面SEO信息
 * @param {string} rarityLevel - 稀有度等级
 * @param {number} recipeCount - 该稀有度下的食谱数量
 * @param {Array} categories - 涉及的分类列表
 * @returns {Object} SEO信息对象
 */
export function getRaritySEO(rarityLevel, recipeCount = 0, categories = []) {
  const categoryList = categories.slice(0, 5).join(', ');
  
  return {
    title: `Grow a Garden ${rarityLevel} Recipes | ${rarityLevel} Dishes`,
    description: `Discover every ${rarityLevel} recipe available in Grow a Garden. Find all the rarest and most valuable dishes to cook, from ${categoryList}.`,
    keywords: `Grow a Garden, ${rarityLevel}, recipes, rare dishes, cooking, ${categoryList}, ${rarityLevel.toLowerCase()} recipes`
  };
}

/**
 * 生成食谱汇总页面SEO信息
 * @param {Object} stats - 统计信息
 * @returns {Object} SEO信息对象
 */
export function getAllRecipesSEO(stats = {}) {
  const { totalRecipes = 0, totalCategories = 0, totalRarities = 0 } = stats;
  
  return {
    title: 'All Grow a Garden Recipes & Ingredients | The Complete List',
    description: `The ultimate list of all recipes in Grow a Garden. Browse every dish by category and rarity, and find the ingredients you need to cook them all. ${totalRecipes} recipes across ${totalCategories} categories.`,
    keywords: 'Grow a Garden, all recipes, complete list, ingredients, categories, rarity, cooking guide, game recipes'
  };
}

/**
 * 生成结构化数据（JSON-LD）
 * @param {string} type - 页面类型：'homepage', 'category', 'recipe', 'rarity', 'all-recipes'
 * @param {Object} data - 页面数据
 * @returns {Object} 结构化数据对象
 */
export function generateStructuredData(type, data = {}) {
  const baseStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Grow a Garden Cooking Recipes',
    url: 'https://grow-a-garden-recipes.com',
    description: 'Complete cooking recipes guide for Grow a Garden game'
  };

  switch (type) {
    case 'recipe':
      return {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        name: data.recipeName || '',
        description: data.description || '',
        recipeCategory: data.category || '',
        recipeIngredient: data.ingredients || [],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.5',
          reviewCount: '100'
        }
      };
    
    case 'category':
      return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${data.categoryName} Recipes`,
        description: data.description || '',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: data.recipeCount || 0
        }
      };
    
    default:
      return baseStructuredData;
  }
}

/**
 * 生成Open Graph标签
 * @param {Object} seoData - SEO数据
 * @param {string} url - 页面URL
 * @param {string} image - 页面图片URL（可选）
 * @returns {Object} Open Graph标签对象
 */
export function generateOpenGraphTags(seoData, url, image = null) {
  return {
    'og:title': seoData.title,
    'og:description': seoData.description,
    'og:url': url,
    'og:type': 'website',
    'og:site_name': 'Grow a Garden Cooking Recipes',
    ...(image && { 'og:image': image })
  };
}

/**
 * 生成Twitter Card标签
 * @param {Object} seoData - SEO数据
 * @param {string} image - 页面图片URL（可选）
 * @returns {Object} Twitter Card标签对象
 */
export function generateTwitterCardTags(seoData, image = null) {
  return {
    'twitter:card': 'summary_large_image',
    'twitter:title': seoData.title,
    'twitter:description': seoData.description,
    ...(image && { 'twitter:image': image })
  };
}
/**
 * 食谱数据处理工具函数
 * 提供食谱数据的解析、筛选和处理功能
 */

import { findCategoryBySlug, createCategorySlugMaps } from './slugUtils.js';

/**
 * 获取所有食谱类别
 * @param {Object} recipesData - 食谱数据对象
 * @returns {Array} 类别数组
 */
export function getAllCategories(recipesData) {
  if (!recipesData || !recipesData.categories) return [];
  return recipesData.categories;
}

/**
 * 获取所有稀有度等级
 * @param {Object} recipesData - 食谱数据对象
 * @returns {Array} 稀有度数组
 */
export function getAllRarities(recipesData) {
  if (!recipesData || !recipesData.rarities) return [];
  return recipesData.rarities;
}

/**
 * 根据类别筛选食谱（支持slug格式）
 * @param {Object} recipesData - 食谱数据对象
 * @param {string} categoryOrSlug - 类别名称或slug格式
 * @returns {Array} 筛选后的食谱数组
 */
export function getRecipesByCategory(recipesData, categoryOrSlug) {
  if (!recipesData || !recipesData.recipes) return [];
  
  // 查找分类ID
  let categoryId = categoryOrSlug;
  
  // 如果传入的是分类名称或slug，转换为ID
  const category = recipesData.categories?.find(cat => 
    cat.name === categoryOrSlug || cat.slug === categoryOrSlug || cat.id === categoryOrSlug
  );
  
  if (category) {
    categoryId = category.id;
  }
  
  // 筛选该分类下的食谱
  return recipesData.recipes.filter(recipe => recipe.categoryId === categoryId);
}

/**
 * 根据稀有度筛选食谱
 * @param {Object} recipesData - 食谱数据对象
 * @param {string} rarityOrSlug - 稀有度名称、ID或slug
 * @returns {Array} 筛选后的食谱数组
 */
export function getRecipesByRarity(recipesData, rarityOrSlug) {
  if (!recipesData || !recipesData.recipes || !rarityOrSlug) return [];
  
  // 查找稀有度ID
  let rarityId = rarityOrSlug;
  
  // 如果传入的是稀有度名称或slug，转换为ID
  const rarity = recipesData.rarities?.find(r => 
    r.name === rarityOrSlug || r.slug === rarityOrSlug || r.id === rarityOrSlug
  );
  
  if (rarity) {
    rarityId = rarity.id;
  }
  
  // 筛选该稀有度的食谱
  return recipesData.recipes.filter(recipe => recipe.rarityId === rarityId);
}

/**
 * 获取所有食谱的扁平化数组
 * @param {Object} recipesData - 食谱数据对象
 * @returns {Array} 所有食谱的数组
 */
export function getAllRecipesFlat(recipesData) {
  if (!recipesData || !recipesData.recipes) return [];
  return recipesData.recipes;
}

/**
 * 根据类别和稀有度筛选食谱
 * @param {Object} recipesData - 食谱数据对象
 * @param {string} category - 类别ID、名称或slug（可选）
 * @param {string} rarity - 稀有度ID、名称或slug（可选）
 * @returns {Array} 筛选后的食谱数组
 */
export function filterRecipes(recipesData, category = null, rarity = null) {
  if (!recipesData || !recipesData.recipes) return [];
  
  let recipes = getAllRecipesFlat(recipesData);
  
  if (category && category !== 'All') {
    // 查找分类ID
    let categoryId = category;
    const categoryObj = recipesData.categories?.find(cat => 
      cat.name === category || cat.slug === category || cat.id === category
    );
    if (categoryObj) {
      categoryId = categoryObj.id;
    }
    recipes = recipes.filter(recipe => recipe.categoryId === categoryId);
  }
  
  if (rarity && rarity !== 'All') {
    // 查找稀有度ID
    let rarityId = rarity;
    const rarityObj = recipesData.rarities?.find(r => 
      r.name === rarity || r.slug === rarity || r.id === rarity
    );
    if (rarityObj) {
      rarityId = rarityObj.id;
    }
    recipes = recipes.filter(recipe => recipe.rarityId === rarityId);
  }
  
  return recipes;
}

/**
 * 根据类别筛选食谱
 * @param {Object} recipesData - 食谱数据对象
 * @param {string} category - 类别ID、名称或slug
 * @returns {Array} 筛选后的食谱数组
 */
export function filterRecipesByCategory(recipesData, category) {
  if (!recipesData || !recipesData.recipes || !category || category === 'All') {
    return getAllRecipesFlat(recipesData);
  }
  
  return getRecipesByCategory(recipesData, category);
}

/**
 * 获取稀有度对应的颜色类名
 * @param {string} rarity - 稀有度等级
 * @returns {string} Tailwind CSS 颜色类名
 */
export function getRarityColor(rarity) {
  const colorMap = {
    'Very Common': 'bg-gray-100 text-gray-800 border-gray-300',
    'Common': 'bg-green-100 text-green-800 border-green-300',
    'Uncommon': 'bg-blue-100 text-blue-800 border-blue-300',
    'Rare': 'bg-purple-100 text-purple-800 border-purple-300',
    'Legendary': 'bg-orange-100 text-orange-800 border-orange-300',
    'Mythical': 'bg-red-100 text-red-800 border-red-300',
    'Divine': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Prismatic': 'bg-pink-100 text-pink-800 border-pink-300',
    'Transcendent': 'bg-indigo-100 text-indigo-800 border-indigo-300'
  };
  
  return colorMap[rarity] || 'bg-gray-100 text-gray-800 border-gray-300';
}

/**
 * 生成食谱唯一ID
 * @param {string} category - 食谱类别
 * @param {number} index - 食谱在类别中的索引
 * @returns {string} 食谱ID
 */
export function generateRecipeId(category, index) {
  // 参数验证
  if (!category || typeof category !== 'string') {
    console.warn('generateRecipeId: category is invalid:', category);
    category = 'unknown';
  }
  if (index === undefined || index === null) {
    index = 0;
  }
  // 确保索引是三位数格式，与实际数据格式保持一致
  const paddedIndex = String(index).padStart(3, '0');
  return `${category.toLowerCase().replace(/\s+/g, '-')}-${paddedIndex}`;
}

/**
 * 根据ID获取食谱详情
 * @param {Object} recipesData - 食谱数据对象
 * @param {string} recipeId - 食谱ID
 * @returns {Object|null} 食谱详情对象或null
 */
export function getRecipeById(recipesData, recipeId) {
  if (!recipesData || !recipesData.recipes || !recipeId) return null;
  
  return recipesData.recipes.find(recipe => recipe.id === recipeId) || null;
}

/**
 * 获取所有食谱的扁平化数组（包含ID）
 * @param {Object} recipesData - 食谱数据对象
 * @returns {Array} 所有食谱的数组
 */
export function getAllRecipesWithIds(recipesData) {
  if (!recipesData || !recipesData.recipes) return [];
  return recipesData.recipes;
}

/**
 * 生成食谱名称
 * @param {Object} recipe - 食谱对象
 * @returns {string} 生成的食谱名称
 */
export function generateRecipeName(recipe) {
  if (!recipe) {
    return 'Unknown Recipe';
  }
  
  // 如果食谱已经有name字段，直接返回
  if (recipe.name) {
    return recipe.name;
  }
  
  // 否则使用食材组合生成名称
  if (recipe.ingredients && recipe.ingredients.length > 0) {
    return recipe.ingredients.join(' + ');
  }
  
  // 最后的备选方案
  if (recipe.rarity && recipe.category) {
    const rarityName = typeof recipe.rarity === 'string' ? recipe.rarity : recipe.rarity?.name || 'Common';
    const categoryName = typeof recipe.category === 'string' ? recipe.category : recipe.category?.name || 'Unknown';
    return `${rarityName} ${categoryName} Recipe`;
  }
  
  return 'Unknown Recipe';
}

/**
 * 获取食材详细信息
 * @param {string} ingredientName - 食材名称
 * @returns {Object} 食材信息对象
 */
export function getIngredientInfo(ingredientName) {
  // 食材信息数据库
  const ingredientDatabase = {
    // 常见蔬菜类
    'Carrot': {
      rarity: 'Very Common',
      difficulty: 'Easy',
      obtainMethod: 'Plant carrot seeds',
      growthTime: '2-3 days',
      tips: 'Can be planted in any season, one of the easiest ingredients to obtain'
    },
    'Potato': {
      rarity: 'Very Common',
      difficulty: 'Easy',
      obtainMethod: 'Plant potato seeds',
      growthTime: '3-4 days',
      tips: 'High yield, basic ingredient for making various recipes'
    },
    'Tomato': {
      rarity: 'Common',
      difficulty: 'Easy',
      obtainMethod: 'Plant tomato seeds',
      growthTime: '4-5 days',
      tips: 'Best planted in summer, can be used for various dishes'
    },
    'Lettuce': {
      rarity: 'Common',
      difficulty: 'Easy',
      obtainMethod: 'Plant lettuce seeds',
      growthTime: '2-3 days',
      tips: 'Fast growing, essential ingredient for salad recipes'
    },
    'Onion': {
      rarity: 'Common',
      difficulty: 'Easy',
      obtainMethod: 'Plant onion seeds',
      growthTime: '3-4 days',
      tips: 'Needed for almost all soup recipes, recommend planting in large quantities'
    },
    
    // 水果类
    'Apple': {
      rarity: 'Common',
      difficulty: 'Medium',
      obtainMethod: 'Plant apple trees',
      growthTime: '7-10 days',
      tips: 'Fruit trees take longer to mature, but provide continuous yield'
    },
    'Strawberry': {
      rarity: 'Uncommon',
      difficulty: 'Medium',
      obtainMethod: 'Plant strawberry seedlings',
      growthTime: '5-6 days',
      tips: 'Requires sufficient sunlight and water, suitable for spring and summer planting'
    },
    'Blueberry': {
      rarity: 'Uncommon',
      difficulty: 'Medium',
      obtainMethod: 'Plant blueberry bushes',
      growthTime: '6-8 days',
      tips: 'High antioxidant value, premium ingredient for making advanced recipes'
    },
    
    // 稀有食材
    'Mushroom': {
      rarity: 'Rare',
      difficulty: 'Hard',
      obtainMethod: 'Forage in dark, damp places or plant mushroom spores',
      growthTime: '5-7 days',
      tips: 'Requires special growing environment, higher success rate when foraging on rainy days'
    },
    'Truffle': {
      rarity: 'Legendary',
      difficulty: 'Very Hard',
      obtainMethod: 'Use trained pigs to search under oak trees',
      growthTime: 'Random appearance',
      tips: 'Extremely rare, can only be found under specific conditions'
    },
    'Golden Corn': {
      rarity: 'Legendary',
      difficulty: 'Very Hard',
      obtainMethod: 'Plant special golden corn seeds',
      growthTime: '10-14 days',
      tips: 'Requires perfect soil and weather conditions, very low success rate'
    },
    
    // 香料和调料
    'Salt': {
      rarity: 'Very Common',
      difficulty: 'Easy',
      obtainMethod: 'Purchase from shop or forage at the beach',
      growthTime: 'Immediately available',
      tips: 'Basic seasoning, recommend keeping in stock'
    },
    'Pepper': {
      rarity: 'Common',
      difficulty: 'Easy',
      obtainMethod: 'Purchase from shop or plant pepper seeds',
      growthTime: '4-5 days',
      tips: 'Important seasoning for enhancing recipe flavor'
    },
    'Herbs': {
      rarity: 'Common',
      difficulty: 'Easy',
      obtainMethod: 'Plant various herb seeds',
      growthTime: '3-4 days',
      tips: 'Includes basil, rosemary, etc., can be harvested repeatedly'
    }
  };
  
  // 如果找不到具体信息，返回默认信息
  const defaultInfo = {
    rarity: 'Common',
    difficulty: 'Medium',
    obtainMethod: 'Obtain through planting or foraging',
    growthTime: '3-5 days',
    tips: 'Check the in-game guide for more obtaining methods'
  };
  
  return ingredientDatabase[ingredientName] || defaultInfo;
}

/**
 * 获取种植难度颜色
 * @param {string} difficulty - 种植难度
 * @returns {string} CSS类名
 */
export function getDifficultyColor(difficulty) {
  const colors = {
    'Easy': 'text-green-600 bg-green-100 border-green-300 dark:text-green-400 dark:bg-green-900 dark:border-green-700',
    'Medium': 'text-yellow-600 bg-yellow-100 border-yellow-300 dark:text-yellow-400 dark:bg-yellow-900 dark:border-yellow-700',
    'Hard': 'text-orange-600 bg-orange-100 border-orange-300 dark:text-orange-400 dark:bg-orange-900 dark:border-orange-700',
    'Very Hard': 'text-red-600 bg-red-100 border-red-300 dark:text-red-400 dark:bg-red-900 dark:border-red-700'
  };
  return colors[difficulty] || colors['Medium'];
}

/**
 * 获取稀有度的详细信息
 * @param {string} rarity - 稀有度
 * @returns {Object} 稀有度详细信息
 */
/**
 * 获取稀有度信息
 * @param {string|Object} rarityOrData - 稀有度名称、ID、slug或食谱数据对象
 * @param {Object} recipesData - 食谱数据（可选，当第一个参数是字符串时需要）
 * @returns {Object} 稀有度信息对象
 */
export function getRarityInfo(rarityOrData, recipesData = null) {
  // 如果传入的是食谱对象，从中提取稀有度ID
  if (typeof rarityOrData === 'object' && rarityOrData.rarityId) {
    const rarity = rarityOrData.rarityId;
    return getRarityInfo(rarity, recipesData);
  }
  
  // 如果有recipesData，优先从中查找
  if (recipesData && recipesData.rarities) {
    const rarity = recipesData.rarities.find(r => 
      r.id === rarityOrData || r.name === rarityOrData || r.slug === rarityOrData
    );
    if (rarity) {
      return rarity;
    }
  }
  
  // 备用的静态稀有度信息
  const rarityInfo = {
    'very-common': {
      id: 'very-common',
      name: 'Very Common',
      slug: 'very-common',
      description: 'Basic recipes that are easy to make, perfect for beginners to practice',
      dropRate: 'Very High',
      sellPrice: 'Very Low',
      icon: '⚪',
      benefits: ['Quick crafting', 'Low cost', 'Stable income']
    },
    'common': {
      id: 'common',
      name: 'Common',
      slug: 'common',
      description: 'Basic recipes with simple preparation and low cost',
      dropRate: 'High',
      sellPrice: 'Low',
      icon: '🟢',
      benefits: ['Easy to make', 'Low cost', 'Suitable for mass production']
    },
    'uncommon': {
      id: 'uncommon',
      name: 'Uncommon',
      slug: 'uncommon',
      description: 'Slightly challenging recipes requiring some cooking skills',
      dropRate: 'Medium-High',
      sellPrice: 'Medium',
      icon: '🔵',
      benefits: ['Medium profit', 'Skill improvement', 'Stable market demand']
    },
    'rare': {
      id: 'rare',
      name: 'Rare',
      slug: 'rare',
      description: 'Precious recipes with lower success rate but rich rewards',
      dropRate: 'Medium',
      sellPrice: 'High',
      icon: '🟣',
      benefits: ['High profit', 'Rare materials', 'Reputation boost']
    },
    'legendary': {
      id: 'legendary',
      name: 'Legendary',
      slug: 'legendary',
      description: 'Legendary recipes requiring advanced skills and rare ingredients',
      dropRate: 'Low',
      sellPrice: 'Very High',
      icon: '🟠',
      benefits: ['Extremely high profit', 'Unique effects', 'Master-level reputation']
    },
    'mythical': {
      id: 'mythical',
      name: 'Mythical',
      slug: 'mythical',
      description: 'Mythical recipes that only top masters can master',
      dropRate: 'Very Low',
      sellPrice: 'Extremely High',
      icon: '🔴',
      benefits: ['Top-tier profit', 'Mythical effects', 'Legendary reputation']
    },
    'divine': {
      id: 'divine',
      name: 'Divine',
      slug: 'divine',
      description: 'Divine recipes possessing extraordinary power',
      dropRate: 'Extremely Low',
      sellPrice: 'Extremely High',
      icon: '🟡',
      benefits: ['Divine profit', 'Transcendent effects', 'Supreme honor']
    },
    'prismatic': {
      id: 'prismatic',
      name: 'Prismatic',
      slug: 'prismatic',
      description: 'Prismatic recipes shining with rainbow light',
      dropRate: 'Extremely Rare',
      sellPrice: 'Priceless',
      icon: '🌈',
      benefits: ['Rainbow profit', 'Prismatic effects', 'Ultimate glory']
    },
    'transcendent': {
      id: 'transcendent',
      name: 'Transcendent',
      slug: 'transcendent',
      description: 'The ultimate recipe that transcends everything, a legendary existence',
      dropRate: 'Legendary',
      sellPrice: 'Priceless treasure',
      icon: '✨',
      benefits: ['Transcendent profit', 'Ultimate effects', 'Eternal legend']
    }
  };
  
  // 尝试通过ID查找
  if (rarityInfo[rarityOrData]) {
    return rarityInfo[rarityOrData];
  }
  
  // 尝试通过名称查找
  const rarityByName = Object.values(rarityInfo).find(r => r.name === rarityOrData);
  if (rarityByName) {
    return rarityByName;
  }
  
  // 返回默认值
  return {
    id: 'unknown',
    name: rarityOrData || 'Unknown',
    slug: 'unknown',
    description: 'Unknown rarity',
    dropRate: 'Unknown',
    sellPrice: 'Unknown',
    icon: '❓',
    benefits: []
  };
}

/**
 * 获取食谱奖励信息
 * @param {Object} recipe - 食谱对象
 * @param {Object} recipesData - 食谱数据（可选，用于查找分类和稀有度信息）
 * @returns {Object} 奖励信息对象
 */
export function getRecipeRewardInfo(recipe, recipesData = null) {
  // 获取分类和稀有度信息
  let category = recipe.category;
  let rarity = recipe.rarity;
  
  // 如果使用新的数据结构，通过ID查找名称
  if (recipe.categoryId && recipesData?.categories) {
    const categoryObj = recipesData.categories.find(cat => cat.id === recipe.categoryId);
    category = categoryObj?.name || recipe.categoryId;
  }
  
  if (recipe.rarityId && recipesData?.rarities) {
    const rarityObj = recipesData.rarities.find(r => r.id === recipe.rarityId);
    rarity = rarityObj?.name || recipe.rarityId;
  }
  
  // 基础奖励根据稀有度确定
  const baseRewards = {
    'Very Common': { coins: '10-20', xp: '5-10', energy: '2-5' },
    'Common': { coins: '20-40', xp: '10-20', energy: '5-10' },
    'Uncommon': { coins: '40-80', xp: '20-40', energy: '10-20' },
    'Rare': { coins: '80-150', xp: '40-80', energy: '20-40' },
    'Legendary': { coins: '150-300', xp: '80-150', energy: '40-80' },
    'Mythical': { coins: '300-500', xp: '150-250', energy: '80-120' },
    'Divine': { coins: '500-800', xp: '250-400', energy: '120-200' },
    'Prismatic': { coins: '800-1200', xp: '400-600', energy: '200-300' },
    'Transcendent': { coins: '1200+', xp: '600+', energy: '300+' }
  };
  
  // 特殊奖励根据分类和稀有度确定
  const specialRewards = [];
  const bestUses = [];
  const tips = [];
  
  // 根据分类添加特殊奖励
  switch (category) {
    case 'Vegetable':
      specialRewards.push('Health Bonus +5%', 'Farming Experience Bonus');
      bestUses.push('Daily nutrition supplement', 'Improve farming skills', 'Base material for advanced dishes');
      tips.push('Vegetable recipes are simple to make, perfect for beginners', 'Can be mass-produced for daily consumption');
      break;
    case 'Fruit':
      specialRewards.push('Energy Recovery Bonus +10%', 'Mood Enhancement');
      bestUses.push('Quick energy recovery', 'Boost character mood', 'Make desserts and beverages');
      tips.push('Fruit recipes can quickly restore energy', 'Making before exploration provides lasting buffs');
      break;
    case 'Grain':
      specialRewards.push('Satiety Duration +20%', 'Stamina Cap Increase');
      bestUses.push('Consume before long tasks', 'Improve work efficiency', 'Make staple dishes');
      tips.push('Grain recipes provide lasting satiety', 'Perfect for long work sessions');
      break;
    case 'Protein':
      specialRewards.push('Strength Bonus +15%', 'Building Speed Boost');
      bestUses.push('Consume before heavy labor', 'Enhance combat ability', 'Fast building construction');
      tips.push('Protein recipes significantly boost strength', 'Essential for large construction projects');
      break;
    case 'Dairy':
      specialRewards.push('Healing Effect +25%', 'Immunity Boost');
      bestUses.push('Quick recovery after injury', 'Disease prevention', 'Make healing potions');
      tips.push('Dairy recipes have excellent healing effects', 'Can serve as natural healing remedies');
      break;
    case 'Spice':
      specialRewards.push('All Effects Enhanced +10%', 'Special Abilities Unlock');
      bestUses.push('Enhance other food effects', 'Unlock hidden recipes', 'Make magical dishes');
      tips.push('Spice recipes can enhance other food effects', 'Key ingredient for advanced cooking');
      break;
    default:
      specialRewards.push('General Bonus +5%');
      bestUses.push('Daily use', 'Skill improvement');
      tips.push('Basic recipe, suitable for daily use');
  }
  
  // 根据稀有度添加额外奖励
  if (['Rare', 'Legendary', 'Mythical', 'Divine', 'Prismatic', 'Transcendent'].includes(rarity)) {
    specialRewards.push('Rare Material Drop Rate Increase');
    bestUses.push('Collect rare materials');
  }
  
  if (['Legendary', 'Mythical', 'Divine', 'Prismatic', 'Transcendent'].includes(rarity)) {
    specialRewards.push('Legendary Reputation +10');
    bestUses.push('Increase reputation level');
    tips.push('Successful crafting grants substantial reputation points');
  }
  
  if (['Mythical', 'Divine', 'Prismatic', 'Transcendent'].includes(rarity)) {
    specialRewards.push('Mythical Achievement Unlock');
    bestUses.push('Unlock hidden content');
    tips.push('May unlock hidden game content');
  }
  
  if (['Prismatic', 'Transcendent'].includes(rarity)) {
    specialRewards.push('Permanent Attribute Boost');
    bestUses.push('Permanent character enhancement');
    tips.push('Successful crafting provides permanent character attribute improvements');
  }
  
  return {
    baseRewards: baseRewards[rarity] || baseRewards['Common'],
    specialRewards,
    bestUses,
    tips,
    marketValue: getMarketValue(rarity),
    sellRecommendation: getSellRecommendation(rarity, category)
  };
}

/**
 * 获取市场价值信息
 * @param {string} rarity - 稀有度
 * @returns {Object} 市场价值信息
 */
function getMarketValue(rarity) {
  const marketValues = {
    'Very Common': { min: 5, max: 15, demand: 'Very High', stability: 'Stable' },
    'Common': { min: 15, max: 35, demand: 'High', stability: 'Stable' },
    'Uncommon': { min: 35, max: 70, demand: 'Medium', stability: 'Fairly Stable' },
    'Rare': { min: 70, max: 120, demand: 'Medium', stability: 'Volatile' },
    'Legendary': { min: 120, max: 250, demand: 'Low', stability: 'Highly Volatile' },
    'Mythical': { min: 250, max: 400, demand: 'Very Low', stability: 'Extremely Volatile' },
    'Divine': { min: 400, max: 600, demand: 'Extremely Low', stability: 'Extremely Volatile' },
    'Prismatic': { min: 600, max: 1000, demand: 'Collector Grade', stability: 'Price Soaring' },
    'Transcendent': { min: 1000, max: 9999, demand: 'Legendary Grade', stability: 'Priceless Treasure' }
  };
  
  return marketValues[rarity] || marketValues['Common'];
}

/**
 * 获取销售建议
 * @param {string} rarity - 稀有度
 * @param {string} category - 分类
 * @returns {string} 销售建议
 */
function getSellRecommendation(rarity, category) {
  if (['Prismatic', 'Transcendent'].includes(rarity)) {
    return 'Recommended to collect, extremely precious, not advised to sell';
  }
  
  if (['Divine', 'Mythical'].includes(rarity)) {
    return 'Recommended for long-term holding, value will continue to rise';
  }
  
  if (rarity === 'Legendary') {
    return 'Can be sold during high demand periods, watch market timing';
  }
  
  if (rarity === 'Rare') {
    return 'Suitable for medium-term trading, stable profit potential';
  }
  
  return 'Suitable for quick sale, maintain cash flow';
}

/**
 * 获取食谱制作步骤和相关信息
 * @param {Object} recipe - 食谱对象
 * @param {Object} recipesData - 食谱数据（可选，用于查找分类和稀有度信息）
 * @returns {Object} 制作信息对象
 */
export function getRecipeCookingInfo(recipe, recipesData = null) {
  if (!recipe) return null;
  
  // 获取分类和稀有度信息
  let category = recipe.category;
  let rarity = recipe.rarity;
  
  // 如果使用新的数据结构，通过ID查找名称
  if (recipe.categoryId && recipesData?.categories) {
    const categoryObj = recipesData.categories.find(cat => cat.id === recipe.categoryId);
    category = categoryObj?.name || recipe.categoryId;
  }
  
  if (recipe.rarityId && recipesData?.rarities) {
    const rarityObj = recipesData.rarities.find(r => r.id === recipe.rarityId);
    rarity = rarityObj?.name || recipe.rarityId;
  }
  
  const { ingredients } = recipe;
  const ingredientCount = ingredients ? ingredients.length : 0;
  
  // 基于稀有度计算烹饪时间
  const getCookingTime = (rarity) => {
    const timeMap = {
      'Very Common': '5-10 minutes',
      'Common': '10-15 minutes',
      'Uncommon': '15-25 minutes',
      'Rare': '25-40 minutes',
      'Legendary': '40-60 minutes',
      'Mythical': '60-90 minutes',
      'Divine': '90-120 minutes',
      'Prismatic': '120-180 minutes',
      'Transcendent': '180-240 minutes'
    };
    return timeMap[rarity] || '15-25 minutes';
  };
  
  // 基于类别生成制作步骤
  const getStepsByCategory = (category, ingredientCount) => {
    const baseSteps = {
      'Soup': [
        '🥄 Open the cooking pot in the game',
        '📦 Add all ingredients to the cooking pot',
        '🔥 Click the "Start Cooking" button',
        '⏰ Wait for the cooking progress bar to complete',
        '✨ Collect the finished soup'
      ],
      'Salad': [
        '🥗 Open the salad preparation station in the game',
        '🥬 Add fresh ingredients to the bowl one by one',
        '🔄 Click the "Mix" button to combine',
        '🍃 Adjust ingredient ratios for best results',
        '✅ Complete the salad preparation'
      ],
      'Smoothie': [
        '🥤 Use the blender in the game',
        '🍓 Add fruit ingredients to the blender',
        '💧 Add appropriate liquid (if needed)',
        '⚡ Click the "Blend" button',
        '🎉 Enjoy your fresh smoothie'
      ],
      'Dessert': [
        '🍰 Go to the baking station in the game',
        '🥄 Mix all ingredients in order',
        '🔥 Set the appropriate baking temperature',
        '⏲️ Wait patiently for baking to complete',
        '🎂 Remove the delicious dessert'
      ]
    };
    
    return baseSteps[category] || [
      '👨‍🍳 Open the appropriate cooking equipment',
      '📋 Prepare all required ingredients',
      '🔄 Follow the game prompts to craft',
      '⏰ Wait for the crafting process to complete',
      '🎊 Harvest your delicious dish'
    ];
  };
  
  // 基于稀有度生成成功要点
  const getSuccessTips = (rarity, category) => {
    const rarityTips = {
      'Very Common': [
        '✅ Ensure all ingredients are prepared',
        '⚡ The crafting process is relatively simple with high success rate'
      ],
      'Common': [
        '✅ Check the freshness of ingredients',
        '🎯 Pay attention to cooking time, avoid over-processing'
      ],
      'Uncommon': [
        '✅ Ensure ingredients are of good quality',
        '🎯 Strictly follow the step sequence',
        '⚠️ Pay attention to temperature and time control'
      ],
      'Rare': [
        '✅ Use the highest quality ingredients',
        '🎯 Precisely control each crafting step',
        '⚠️ Avoid crafting in bad weather',
        '💡 Recommended to try when your skill level is high in the game'
      ],
      'Legendary': [
        '✅ Only use perfect quality rare ingredients',
        '🎯 Ensure cooking skills have reached advanced level',
        '⚠️ Choose the best game time for crafting',
        '💡 May require special cooking equipment',
        '🌟 Will receive generous rewards upon success'
      ]
    };
    
    const defaultTips = [
      '✅ Carefully prepare all ingredients',
      '🎯 Follow the crafting steps',
      '⚠️ Pay attention to crafting environment and conditions'
    ];
    
    return rarityTips[rarity] || defaultTips;
  };
  
  return {
    cookingTime: getCookingTime(rarity),
    steps: getStepsByCategory(category, ingredientCount),
    successTips: getSuccessTips(rarity, category),
    difficulty: rarity,
    estimatedXP: getEstimatedXP(rarity),
    specialRequirements: getSpecialRequirements(rarity)
  };
}

/**
 * 根据稀有度估算经验值奖励
 * @param {string} rarity - 稀有度
 * @returns {string} 经验值范围
 */
function getEstimatedXP(rarity) {
  const xpMap = {
    'Very Common': '10-25 XP',
    'Common': '25-50 XP',
    'Uncommon': '50-100 XP',
    'Rare': '100-200 XP',
    'Legendary': '200-400 XP',
    'Mythical': '400-600 XP',
    'Divine': '600-1000 XP',
    'Prismatic': '1000-1500 XP',
    'Transcendent': '1500-2500 XP'
  };
  return xpMap[rarity] || '50-100 XP';
}

/**
 * 获取特殊制作要求
 * @param {string} rarity - 稀有度
 * @returns {Array} 特殊要求列表
 */
function getSpecialRequirements(rarity) {
  const requirementMap = {
    'Very Common': [],
    'Common': [],
    'Uncommon': ['Recommended cooking skill level ≥ 3'],
    'Rare': ['Requires cooking skill level ≥ 5', 'Recommended to use advanced cooking equipment'],
    'Legendary': ['Requires cooking skill level ≥ 8', 'Must use professional cooking equipment', 'Recommended to craft under perfect weather conditions'],
    'Mythical': ['Requires cooking skill level ≥ 10', 'Must use legendary cooking equipment', 'Requires special crafting environment'],
    'Divine': ['Requires cooking skill level ≥ 12', 'Must use divine cooking equipment', 'Requires perfect crafting conditions'],
    'Prismatic': ['Requires cooking skill level ≥ 15', 'Must use prismatic cooking equipment', 'Requires extremely rare crafting conditions'],
    'Transcendent': ['Requires cooking skill level ≥ 20', 'Must use transcendent cooking equipment', 'Requires legendary crafting conditions']
  };
  return requirementMap[rarity] || [];
}

/**
 * 获取食谱统计信息
 * @param {Object} recipesData - 食谱数据对象
 * @returns {Object} 统计信息对象
 */
export function getRecipeStats(recipesData) {
  if (!recipesData) {
    return {
      totalCategories: 0,
      totalRecipes: 0,
      totalIngredients: 0,
      totalRarities: 0
    };
  }

  const categories = getAllCategories(recipesData);
  const rarities = getAllRarities(recipesData);
  const allRecipes = getAllRecipesFlat(recipesData);
  
  // 获取所有独特的食材
  const allIngredients = new Set();
  allRecipes.forEach(recipe => {
    if (recipe.ingredients) {
      recipe.ingredients.forEach(ingredient => {
        allIngredients.add(ingredient);
      });
    }
  });

  return {
    totalCategories: categories.length,
    totalRecipes: allRecipes.length,
    totalIngredients: allIngredients.size,
    totalRarities: rarities.length
  };
}
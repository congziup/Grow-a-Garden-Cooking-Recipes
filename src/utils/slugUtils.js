/**
 * Slug工具函数 - 用于处理分类名称与SEO友好URL之间的转换
 * 实现分类名称的slug化处理，提升URL的SEO友好性
 */

/**
 * 将分类名称转换为SEO友好的slug格式
 * @param {string} categoryName - 原始分类名称
 * @returns {string} - SEO友好的slug字符串
 */
export function categoryToSlug(categoryName) {
  if (!categoryName || typeof categoryName !== 'string') {
    return '';
  }
  
  return categoryName
    .toLowerCase() // 转换为小写
    .trim() // 去除首尾空格
    .replace(/[\s_]+/g, '-') // 将空格和下划线替换为连字符
    .replace(/[^a-z0-9\-]/g, '') // 移除非字母数字和连字符的字符
    .replace(/-+/g, '-') // 将多个连续连字符合并为一个
    .replace(/^-|-$/g, ''); // 去除首尾的连字符
}

/**
 * 将slug格式转换回分类名称
 * @param {string} slug - slug格式的字符串
 * @returns {string} - 转换后的分类名称
 */
export function slugToCategory(slug) {
  if (!slug || typeof slug !== 'string') {
    return '';
  }
  
  return slug
    .split('-') // 按连字符分割
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // 首字母大写
    .join(' '); // 用空格连接
}

/**
 * 创建分类slug - 兼容函数别名
 * @param {string} categoryName - 分类名称
 * @returns {string} - SEO友好的slug字符串
 */
export function createCategorySlug(categoryName) {
  return categoryToSlug(categoryName);
}

/**
 * 创建分类名称到slug的映射表
 * @param {Array} categories - 分类名称数组
 * @returns {Object} - 包含categoryToSlug和slugToCategory映射的对象
 */
export function createCategorySlugMaps(categories) {
  const categoryToSlugMap = {};
  const slugToCategoryMap = {};
  
  categories.forEach(category => {
    const slug = categoryToSlug(category);
    categoryToSlugMap[category] = slug;
    slugToCategoryMap[slug] = category;
  });
  
  return {
    categoryToSlugMap,
    slugToCategoryMap
  };
}

/**
 * 根据slug查找对应的分类名称（支持映射表查找）
 * @param {string} slug - slug格式的字符串
 * @param {Object} slugToCategoryMap - slug到分类名称的映射表
 * @returns {string} - 对应的分类名称
 */
export function findCategoryBySlug(slug, slugToCategoryMap = {}) {
  // 优先使用映射表查找
  if (slugToCategoryMap[slug]) {
    return slugToCategoryMap[slug];
  }
  
  // 如果映射表中没有，则使用通用转换函数
  return slugToCategory(slug);
}

/**
 * 根据分类名称查找对应的slug（支持映射表查找）
 * @param {string} categoryName - 分类名称
 * @param {Object} categoryToSlugMap - 分类名称到slug的映射表
 * @returns {string} - 对应的slug
 */
export function findSlugByCategory(categoryName, categoryToSlugMap = {}) {
  // 优先使用映射表查找
  if (categoryToSlugMap[categoryName]) {
    return categoryToSlugMap[categoryName];
  }
  
  // 如果映射表中没有，则使用通用转换函数
  return categoryToSlug(categoryName);
}
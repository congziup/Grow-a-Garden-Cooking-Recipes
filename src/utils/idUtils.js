/**
 * ID生成工具函数
 * 用于为食谱生成唯一标识符
 */

/**
 * 生成食谱ID
 * 基于分类名称和索引生成唯一的食谱ID
 * @param {string} category - 食谱分类名称
 * @param {number} index - 食谱在分类中的索引
 * @returns {string} 生成的食谱ID
 */
export function generateRecipeId(category, index) {
  // 参数验证
  if (!category || typeof category !== 'string') {
    console.warn('generateRecipeId: category is invalid:', category);
    return `unknown-${String(index || 0).padStart(3, '0')}`;
  }
  
  // 将分类名称转换为小写并替换空格为连字符
  const categorySlug = category.toLowerCase().replace(/\s+/g, '-');
  // 确保索引是三位数格式，与实际数据格式保持一致
  const paddedIndex = String(index || 0).padStart(3, '0');
  return `${categorySlug}-${paddedIndex}`;
}

/**
 * 从食谱ID中解析分类和索引
 * @param {string} recipeId - 食谱ID
 * @returns {Object} 包含category和index的对象
 */
export function parseRecipeId(recipeId) {
  const parts = recipeId.split('-');
  const index = parseInt(parts[parts.length - 1], 10);
  const categorySlug = parts.slice(0, -1).join('-');
  
  // 将分类slug转换回原始格式（首字母大写，空格分隔）
  const category = categorySlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  return {
    category,
    index: isNaN(index) ? 0 : index
  };
}

/**
 * 验证食谱ID格式是否正确
 * @param {string} recipeId - 要验证的食谱ID
 * @returns {boolean} ID格式是否正确
 */
export function isValidRecipeId(recipeId) {
  if (!recipeId || typeof recipeId !== 'string') {
    return false;
  }
  
  const parts = recipeId.split('-');
  if (parts.length < 2) {
    return false;
  }
  
  const lastPart = parts[parts.length - 1];
  return !isNaN(parseInt(lastPart, 10));
}
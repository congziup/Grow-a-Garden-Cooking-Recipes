import { getRecipesByCategory } from '@/utils/recipeUtils';
import { getCategorySEO } from '@/utils/seoUtils';
import { findCategoryBySlug, createCategorySlugMaps } from '@/utils/slugUtils';

/**
 * 生成分类页面的元数据
 * @param {Object} params - 路由参数
 * @returns {Object} 元数据对象
 */
export async function generateMetadata({ params }) {
  const categorySlug = decodeURIComponent(params.category);
  
  // 获取食谱数据以计算该分类下的食谱数量
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/recipes.json`);
    const recipesData = await response.json();
    
    // 支持slug格式的分类查找
    const categoryRecipes = getRecipesByCategory(recipesData, categorySlug);
    let actualCategory = categorySlug;
    
    if (categoryRecipes.length > 0) {
      // 从返回的食谱中获取实际的分类名称
      actualCategory = categoryRecipes[0].category;
    } else {
      // 如果没有找到食谱，尝试通过slug映射查找
      const allCategories = recipesData.recipes.map(cat => cat.category);
      const { slugToCategoryMap } = createCategorySlugMaps(allCategories);
      const foundCategory = findCategoryBySlug(categorySlug, slugToCategoryMap);
      if (foundCategory) {
        actualCategory = foundCategory;
      }
    }
    
    const seoData = getCategorySEO(actualCategory, categoryRecipes.length);
    
    return {
      title: seoData.title,
      description: seoData.description,
      keywords: seoData.keywords,
      openGraph: {
        title: seoData.title,
        description: seoData.description,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: seoData.title,
        description: seoData.description,
      },
    };
  } catch (error) {
    // 如果获取数据失败，返回基本的元数据
    const fallbackSeoData = getCategorySEO(categorySlug, 0);
    return {
      title: fallbackSeoData.title,
      description: fallbackSeoData.description,
      keywords: fallbackSeoData.keywords,
    };
  }
}

/**
 * 分类页面布局组件
 * @param {Object} props - 组件属性
 * @param {React.ReactNode} props.children - 子组件
 * @returns {React.ReactElement} 布局组件
 */
export default function CategoryLayout({ children }) {
  return children;
}
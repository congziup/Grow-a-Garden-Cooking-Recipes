/**
 * 菜谱汇总页面的布局组件
 * 设置SEO元数据
 */
export const metadata = {
  title: 'All Grow a Garden Recipes & Ingredients | The Complete List',
  description: 'The ultimate list of all recipes in Grow a Garden. Browse every dish by category and rarity, and find the ingredients you need to cook them all.',
  keywords: 'Grow a Garden, recipes, ingredients, cooking, game recipes, all recipes, complete list, categories, rarity',
  openGraph: {
    title: 'All Grow a Garden Recipes & Ingredients | The Complete List',
    description: 'The ultimate list of all recipes in Grow a Garden. Browse every dish by category and rarity, and find the ingredients you need to cook them all.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All Grow a Garden Recipes & Ingredients | The Complete List',
    description: 'The ultimate list of all recipes in Grow a Garden. Browse every dish by category and rarity, and find the ingredients you need to cook them all.',
  },
};

/**
 * 菜谱汇总页面布局组件
 * @param {Object} props - 组件属性
 * @param {React.ReactNode} props.children - 子组件
 * @returns {React.ReactElement} 布局组件
 */
export default function RecipesLayout({ children }) {
  return children;
}
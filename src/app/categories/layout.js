/**
 * 分类汇总页面的布局组件
 * 设置SEO元数据
 */
export const metadata = {
  title: 'All Recipe Categories | Grow a Garden Cooking Guide',
  description: 'Browse all recipe categories in Grow a Garden. Discover soups, salads, cakes, pies, burgers and more. Find the perfect recipe category for your cooking adventure.',
  keywords: 'Grow a Garden, recipe categories, cooking categories, soup recipes, salad recipes, cake recipes, pie recipes, burger recipes, game cooking',
  openGraph: {
    title: 'All Recipe Categories | Grow a Garden Cooking Guide',
    description: 'Browse all recipe categories in Grow a Garden. Discover soups, salads, cakes, pies, burgers and more. Find the perfect recipe category for your cooking adventure.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All Recipe Categories | Grow a Garden Cooking Guide',
    description: 'Browse all recipe categories in Grow a Garden. Discover soups, salads, cakes, pies, burgers and more. Find the perfect recipe category for your cooking adventure.',
  },
};

/**
 * 分类汇总页面布局组件
 * @param {Object} props - 组件属性
 * @param {React.ReactNode} props.children - 子组件
 * @returns {React.ReactElement} 布局组件
 */
export default function CategoriesLayout({ children }) {
  return children;
}
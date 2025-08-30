import Link from 'next/link';
import { createCategorySlug } from '@/utils/slugUtils';

/**
 * 分类标签组件
 * @param {Object} props - 组件属性
 * @param {string|Object} props.category - 分类名称或分类对象
 * @param {boolean} props.clickable - 是否可点击，默认为true
 * @param {string} props.size - 标签大小，可选值：'sm', 'md', 'lg'，默认为'md'
 * @param {number} props.count - 显示的数量（可选）
 * @param {string} props.className - 额外的CSS类名
 * @param {string} props.variant - 样式变体，可选值：'default', 'blue', 'green'，默认为'default'
 * @returns {JSX.Element} 分类标签组件
 */
export default function CategoryTag({ 
  category, 
  clickable = true, 
  size = 'md', 
  count, 
  className = '',
  variant = 'default'
}) {
  // 支持新旧数据结构
  const categoryName = typeof category === 'string' ? category : category?.name || 'Unknown';
  const categorySlug = typeof category === 'string' ? category : category?.slug || category?.name || 'unknown';
  // 根据大小设置样式
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };
  
  // 根据变体设置颜色样式
  const variantClasses = {
    default: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600',
    blue: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700',
    green: 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700'
  };
  
  const hoverClasses = {
    default: 'hover:bg-gray-200 dark:hover:bg-gray-600',
    blue: 'hover:bg-blue-200 dark:hover:bg-blue-800',
    green: 'hover:bg-green-200 dark:hover:bg-green-800'
  };
  
  const baseClasses = `inline-flex items-center rounded-lg font-medium border transition-colors ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;
  
  const content = (
    <>
      <span>{categoryName}</span>
      {count !== undefined && (
        <span className="ml-2 px-2 py-1 bg-white bg-opacity-30 dark:bg-black dark:bg-opacity-30 text-xs rounded-full">
          {count}
        </span>
      )}
    </>
  );
  
  if (clickable) {
    return (
      <Link
        href={`/categories/${createCategorySlug(categorySlug)}`}
        className={`${baseClasses} ${hoverClasses[variant]} cursor-pointer`}
      >
        {content}
      </Link>
    );
  }
  
  return (
    <span className={baseClasses}>
      {content}
    </span>
  );
}
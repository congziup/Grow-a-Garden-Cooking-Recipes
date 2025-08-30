import Link from 'next/link';
import { getRarityColor } from '@/utils/recipeUtils';

/**
 * 稀有度标签组件
 * @param {Object} props - 组件属性
 * @param {string|Object} props.rarity - 稀有度等级或稀有度对象
 * @param {boolean} props.clickable - 是否可点击，默认为true
 * @param {string} props.size - 标签大小，可选值：'sm', 'md', 'lg'，默认为'md'
 * @param {number} props.count - 显示的数量（可选）
 * @param {string} props.className - 额外的CSS类名
 * @returns {JSX.Element} 稀有度标签组件
 */
export default function RarityTag({ 
  rarity, 
  clickable = true, 
  size = 'md', 
  count, 
  className = '' 
}) {
  // 支持新旧数据结构
  const rarityName = typeof rarity === 'string' ? rarity : rarity?.name || 'Common';
  const raritySlug = typeof rarity === 'string' ? rarity : rarity?.slug || rarity?.name || 'common';
  
  const rarityColorClass = getRarityColor(rarityName);
  
  // 根据大小设置样式
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };
  
  const baseClasses = `inline-flex items-center rounded-full font-medium border-2 transition-colors ${sizeClasses[size]} ${rarityColorClass} dark:bg-opacity-20 dark:border-opacity-30 ${className}`;
  
  const content = (
    <>
      <span>{rarityName}</span>
      {count !== undefined && (
        <span className="ml-2 px-2 py-1 bg-white bg-opacity-30 text-xs rounded-full">
          {count}
        </span>
      )}
    </>
  );
  
  if (clickable) {
    return (
      <Link
        href={`/rarity/${encodeURIComponent(raritySlug)}`}
        className={`${baseClasses} hover:opacity-80 cursor-pointer`}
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
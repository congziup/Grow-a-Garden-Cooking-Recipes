'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { findCategoryBySlug, createCategorySlugMaps } from '@/utils/slugUtils';
import { getAllCategories } from '@/utils/recipeUtils';

/**
 * 面包屑导航组件
 * 支持动态路径显示和自定义面包屑项
 * 自动根据当前路径生成导航层级
 */
export default function Breadcrumb({ customItems = null, className = '' }) {
  const pathname = usePathname();

  /**
   * Path name mapping configuration
   * Maps URL paths to user-friendly display names
   */
  const pathNameMap = {
    '': 'Home',
    'recipes': 'All Recipes',
    'categories': 'Recipe Categories', // 分类汇总页面显示为Recipe Categories
    'rarity': 'All Recipes', // 稀有度页面应导航到食谱汇总页面
    'favorites': 'Favorites',
    'about': 'About',
    'search': 'Search',
    'profile': 'Profile',
    'settings': 'Settings',
  };

  /**
   * Path href mapping configuration
   * Maps URL paths to actual navigation hrefs
   */
  const pathHrefMap = {
    'rarity': '/recipes', // 稀有度页面的面包屑应指向食谱汇总页面
    // 移除categories的重定向，让它保持原始路径
  };

  /**
   * 生成面包屑项目
   * @returns {Array} 面包屑项目数组
   */
  const generateBreadcrumbItems = () => {
    if (customItems) {
      return customItems;
    }

    const pathSegments = pathname.split('/').filter(segment => segment !== '');
    
    // 特殊处理食谱详情页面：/recipes/[id]
    if (pathSegments.length === 2 && pathSegments[0] === 'recipes' && pathSegments[1] !== 'recipes') {
      return generateRecipeDetailBreadcrumb(pathSegments[1]);
    }
    
    const breadcrumbItems = [
      {
        name: 'Home',
        href: '/',
        current: pathSegments.length === 0
      }
    ];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments.length - 1;
      const parentSegment = index > 0 ? pathSegments[index - 1] : '';
      
      // 使用自定义href映射或默认路径
      const href = pathHrefMap[segment] || currentPath;
      
      breadcrumbItems.push({
        name: pathNameMap[segment] || formatSegmentName(segment, parentSegment),
        href: href,
        current: isLast
      });
    });

    return breadcrumbItems;
  };

  /**
   * 为食谱详情页面生成特殊的面包屑导航
   * 层级：Home > All Recipes > Category > Recipe Details
   * @param {string} recipeId - 食谱ID
   * @returns {Array} 面包屑项目数组
   */
  const generateRecipeDetailBreadcrumb = (recipeId) => {
    // 由于这是客户端组件，我们无法直接获取食谱数据
    // 这里返回一个通用的面包屑结构
    return [
      {
        name: 'Home',
        href: '/',
        current: false
      },
      {
        name: 'All Recipes',
        href: '/recipes',
        current: false
      },
      {
        name: 'Recipe Details',
        href: pathname,
        current: true
      }
    ];
  };

  /**
   * 格式化路径段名称
   * 将URL段转换为用户友好的显示名称
   * @param {string} segment - URL路径段
   * @param {string} parentSegment - 父级路径段，用于判断上下文
   * @returns {string} 格式化后的名称
   */
  const formatSegmentName = (segment, parentSegment = '') => {
    // Handle dynamic route parameters (like [id])
    if (segment.startsWith('[') && segment.endsWith(']')) {
      return 'Details';
    }
    
    // 特殊处理分类页面的slug格式
    if (parentSegment === 'categories') {
      try {
        // 尝试从slug映射中查找实际的分类名称
        const allCategories = getAllCategories({ recipes: [] }); // 这里需要实际的数据，但在客户端组件中无法获取
        // 作为临时方案，我们先尝试解码
        const decoded = decodeURIComponent(segment);
        
        // 如果是slug格式（包含连字符），尝试转换为分类名称
        if (segment.includes('-')) {
          return segment
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
        }
        
        return decoded;
      } catch (e) {
        // 解码失败，使用默认处理
      }
    }
    
    // 对于编码的中文字符，进行解码
    try {
      const decoded = decodeURIComponent(segment);
      // 如果解码后包含中文字符，直接返回
      if (/[\u4e00-\u9fa5]/.test(decoded)) {
        return decoded;
      }
    } catch (e) {
      // 解码失败，继续使用原始处理逻辑
    }
    
    // 将连字符和下划线替换为空格，并首字母大写
    return segment
      .replace(/[-_]/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const breadcrumbItems = generateBreadcrumbItems();

  // Don't show breadcrumb if only home page
  if (breadcrumbItems.length <= 1) {
    return null;
  }

  // 如果有自定义项目，优先使用自定义项目
  if (customItems) {
    // 使用自定义面包屑项目
  }

  return (
    <nav className={`flex ${className}`} aria-label="Breadcrumb navigation">
      <ol className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
        {breadcrumbItems.map((item, index) => (
          <li key={item.href} className="flex items-center">
            {index > 0 && (
              <svg
                className="flex-shrink-0 h-4 w-4 text-gray-300 mx-2"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            
            {item.current ? (
              <span
                className="font-medium text-gray-900 dark:text-gray-100"
                aria-current="page"
              >
                {item.name}
              </span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200"
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * 面包屑容器组件
 * 提供标准的容器样式和间距
 * 当在首页时不渲染容器，避免空白区域
 */
export function BreadcrumbContainer({ children, className = '' }) {
  const pathname = usePathname();
  
  // 如果是首页，直接不渲染容器
  if (pathname === '/') {
    return null;
  }

  return (
    <div className={`bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {children}
      </div>
    </div>
  );
}

/**
 * 自定义面包屑项目类型定义
 * @typedef {Object} BreadcrumbItem
 * @property {string} name - 显示名称
 * @property {string} href - 链接地址
 * @property {boolean} current - 是否为当前页面
 */
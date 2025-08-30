import Link from 'next/link';

/**
 * 通用导航链接组件
 * @param {Object} props - 组件属性
 * @param {string} props.href - 链接地址
 * @param {React.ReactNode} props.children - 子元素
 * @param {string} props.variant - 样式变体，可选值：'primary', 'secondary', 'outline', 'ghost'
 * @param {string} props.size - 大小，可选值：'sm', 'md', 'lg'
 * @param {string} props.className - 额外的CSS类名
 * @param {boolean} props.disabled - 是否禁用
 * @returns {JSX.Element} 导航链接组件
 */
export default function NavigationLink({ 
  href, 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false 
}) {
  // 根据大小设置样式
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  // 根据变体设置样式
  const variantClasses = {
    primary: 'bg-green-600 text-white hover:bg-green-700 border-green-600',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 border-gray-600',
    outline: 'bg-transparent text-green-600 border-green-600 hover:bg-green-50 dark:text-green-400 dark:border-green-400 dark:hover:bg-green-900',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 border-transparent'
  };
  
  const baseClasses = `inline-flex items-center justify-center rounded-lg font-medium border transition-colors duration-200 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;
  
  const disabledClasses = disabled 
    ? 'opacity-50 cursor-not-allowed pointer-events-none' 
    : 'cursor-pointer';
  
  if (disabled) {
    return (
      <span className={`${baseClasses} ${disabledClasses}`}>
        {children}
      </span>
    );
  }
  
  return (
    <Link href={href} className={`${baseClasses} ${disabledClasses}`}>
      {children}
    </Link>
  );
}

/**
 * 带图标的导航链接组件
 * @param {Object} props - 组件属性
 * @param {string} props.href - 链接地址
 * @param {React.ReactNode} props.icon - 图标元素
 * @param {React.ReactNode} props.children - 子元素
 * @param {string} props.iconPosition - 图标位置，可选值：'left', 'right'
 * @param {Object} otherProps - 其他传递给NavigationLink的属性
 * @returns {JSX.Element} 带图标的导航链接组件
 */
export function NavigationLinkWithIcon({ 
  href, 
  icon, 
  children, 
  iconPosition = 'left', 
  ...otherProps 
}) {
  return (
    <NavigationLink href={href} {...otherProps}>
      {iconPosition === 'left' && icon && (
        <span className="mr-2">{icon}</span>
      )}
      {children}
      {iconPosition === 'right' && icon && (
        <span className="ml-2">{icon}</span>
      )}
    </NavigationLink>
  );
}

/**
 * 返回按钮组件
 * @param {Object} props - 组件属性
 * @param {string} props.href - 返回链接地址，默认为'/'
 * @param {string} props.text - 按钮文本，默认为'返回'
 * @param {Object} otherProps - 其他传递给NavigationLink的属性
 * @returns {JSX.Element} 返回按钮组件
 */
export function BackButton({ href = '/', text = 'Back', ...otherProps }) {
  const backIcon = (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
  );
  
  return (
    <NavigationLinkWithIcon 
      href={href} 
      icon={backIcon} 
      iconPosition="left"
      variant="secondary"
      {...otherProps}
    >
      {text}
    </NavigationLinkWithIcon>
  );
}
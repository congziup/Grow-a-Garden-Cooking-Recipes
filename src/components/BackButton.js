'use client';

/**
 * 返回按钮组件 - 客户端组件，用于处理浏览器历史记录导航
 * @param {Object} props - 组件属性
 * @param {string} props.className - 自定义样式类名
 * @param {React.ReactNode} props.children - 按钮内容
 * @returns {JSX.Element} 返回按钮组件
 */
export default function BackButton({ className = '', children }) {
  /**
   * 处理返回上一页操作
   */
  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else {
      // 如果没有历史记录，则跳转到首页
      window.location.href = '/';
    }
  };

  return (
    <button
      onClick={handleBack}
      className={className}
    >
      {children}
    </button>
  );
}
'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'

/**
 * 主题提供者组件
 * 封装next-themes的ThemeProvider，提供主题切换功能
 */
export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
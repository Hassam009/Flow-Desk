import { useEffect } from 'react'
import { useThemeStore } from '@/stores/themeStore'

export function useTheme() {
  const { theme, setTheme, applyTheme } = useThemeStore()

  // Apply theme on mount and when theme changes
  useEffect(() => {
    // Apply theme immediately
    applyTheme()

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const handleSystemThemeChange = () => {
      // Only apply if current theme is 'system'
      if (theme === 'system') {
        applyTheme()
      }
    }

    // Add event listener
    mediaQuery.addEventListener('change', handleSystemThemeChange)
    
    // Cleanup
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange)
  }, [theme, applyTheme])

  return { theme, setTheme }
}
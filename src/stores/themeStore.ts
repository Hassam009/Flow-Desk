import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Define the theme type
type Theme = 'light' | 'dark' | 'system'

// Define the store interface
interface ThemeStore {
  theme: Theme
  setTheme: (theme: Theme) => void
  getActualTheme: () => 'light' | 'dark'
  applyTheme: () => void
}

// Create the store with persistence
export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      // Initial state
      theme: 'system',
      
      // Action to set theme
      setTheme: (theme) => {
        set({ theme })
        get().applyTheme() // Apply theme immediately when changed
      },
      
      // Get the actual theme (resolves 'system' to real theme)
      getActualTheme: () => {
        const { theme } = get()
        if (theme === 'system') {
          // Check system preference
          return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        }
        return theme
      },
      
      // Apply theme to document
      applyTheme: () => {
        const actualTheme = get().getActualTheme()
        // Add or remove 'dark' class from document
        document.documentElement.classList.toggle('dark', actualTheme === 'dark')
      }
    }),
    {
      name: 'theme-storage', // localStorage key
    }
  )
)
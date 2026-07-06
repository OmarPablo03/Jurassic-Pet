import { createContext, useContext } from 'react'

export type ThemeName = 'clasico' | 'oscuro' | 'selva'

export interface ThemeContextType {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme debe usarse dentro de ThemeProvider')
  return context
}
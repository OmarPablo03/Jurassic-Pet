import { createContext, useContext } from 'react'

export type FontSize = 'pequeno' | 'medio' | 'normal' | 'grande' | 'extragrande'

export interface FontSizeContextType {
  fontSize: FontSize
  setFontSize: (size: FontSize) => void
}

export const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined)

export function useFontSize() {
  const context = useContext(FontSizeContext)
  if (!context) throw new Error('useFontSize debe usarse dentro de FontSizeProvider')
  return context
}
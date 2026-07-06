import { useState } from 'react'
import type { ReactNode } from 'react'
import { FontSizeContext } from './useFontSize'
import type { FontSize } from './useFontSize'

export function FontSizeProvider({ children }: { children: ReactNode }) {
  const [fontSize, setFontSize] = useState<FontSize>('normal')

  return (
    <FontSizeContext.Provider value={{ fontSize, setFontSize }}>
      <div className={`fontsize-${fontSize}`}>{children}</div>
    </FontSizeContext.Provider>
  )
}
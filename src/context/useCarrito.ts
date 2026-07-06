import { createContext, useContext } from 'react'
import type { Dinosaurio } from '../data/dinosaurios'

export interface CarritoContextType {
  items: Dinosaurio[]
  agregar: (dino: Dinosaurio) => void
  quitar: (id: number) => void
}

export const CarritoContext = createContext<CarritoContextType | undefined>(undefined)

export function useCarrito() {
  const context = useContext(CarritoContext)
  if (!context) throw new Error('useCarrito debe usarse dentro de CarritoProvider')
  return context
}
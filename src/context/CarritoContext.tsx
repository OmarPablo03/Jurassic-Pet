import { useState } from 'react'
import type { ReactNode } from 'react'
import { CarritoContext } from './useCarrito'
import type { Dinosaurio } from '../data/dinosaurios'

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Dinosaurio[]>([])

  function agregar(dino: Dinosaurio) {
    setItems((prev) => [...prev, dino])
  }

  function quitar(id: number) {
    setItems((prev) => {
      const index = prev.findIndex((item) => item.id === id)
      if (index === -1) return prev
      const nuevo = [...prev]
      nuevo.splice(index, 1)
      return nuevo
    })
  }

  return (
    <CarritoContext.Provider value={{ items, agregar, quitar }}>
      {children}
    </CarritoContext.Provider>
  )
}
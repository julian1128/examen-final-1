import { createContext, useContext, useState } from 'react'

const FavoritesContext = createContext<any>(null)

export function FavoritesProvider({ children }: any) {
  const [favorites, setFavorites] = useState<any[]>([])

  const addFavorite = (dragon: any) => {
    if (!dragon) return
    setFavorites((prev) => {
      const existe = prev.some((fav) => fav.nombre === dragon.nombre)
      if (existe) return prev
      return [...prev, dragon]
    })
  }

  const removeFavorite = (dragonName: any) => {
    setFavorites((prev) => prev.filter((fav) => fav.nombre !== dragonName))
  }

  const isFavorite = (dragonName: any) => {
    return favorites.some((fav) => fav.nombre === dragonName)
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites debe usarse dentro de FavoritesProvider')
  }
  return context
}
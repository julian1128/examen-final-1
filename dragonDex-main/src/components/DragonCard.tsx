import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

export default function DragonCard({ dragon }: { dragon: any }) {
  if (!dragon) return null

  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const favorito = isFavorite(dragon.nombre)

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (favorito) {
      removeFavorite(dragon.nombre)
    } else {
      addFavorite(dragon)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col p-4 relative">
      <button
        onClick={toggleFavorite}
        type="button"
        className="absolute top-4 right-4 text-2xl focus:outline-none transition-transform hover:scale-110 z-10 p-1"
      >
        <i className={favorito ? 'fas fa-heart text-red-500' : 'far fa-heart text-gray-400'}></i>
      </button>

      <div className="h-48 flex items-center justify-center bg-gray-50 rounded-lg p-2">
        <img
          src={dragon.imagen}
          alt={dragon.nombre}
          className="h-full object-contain"
        />
      </div>

      <div className="mt-4 flex flex-col flex-grow">
        <Link
          to={`/dragon/${dragon.nombre}`}
          className="text-lg font-bold text-gray-800 capitalize hover:text-red-500 transition-colors"
        >
          {dragon.nombre}
        </Link>

        <div className="flex flex-wrap gap-2 mt-2">
          {dragon.tipos?.map((tipo: string) => (
            <span
              key={tipo}
              className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-gray-100 text-gray-700 uppercase tracking-wider"
            >
              {tipo}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
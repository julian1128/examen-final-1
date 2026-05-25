import { useFavorites } from '../context/FavoritesContext';
import DragonList from '../components/DragonList';
import EmptyState from '../components/EmptyState';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6 uppercase tracking-wide">
        Mis Dragones Favoritos
      </h1>

      {favorites.length === 0 ? (
        <EmptyState message="Aún no has guardado ningún dragón en tus favoritos." />
      ) : (
        <DragonList dragons={favorites} />
      )}
    </div>
  );
}
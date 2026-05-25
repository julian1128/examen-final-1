import { useEffect, useState } from 'react';
import { fetchDragons } from '../services/DragonService';
import SearchBar from '../components/SearchBar';
import DragonList from '../components/DragonList';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function Home() {
  const [dragons, setDragons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchDragons()
      .then((data) => {
        setDragons(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Error al conectar con el servidor.');
        setLoading(false);
      });
  }, []);

  const filteredDragons = dragons.filter((dragon) =>
    dragon.nombre.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6 uppercase tracking-wide">
        Catálogo DragonDex
      </h1>
      
      <SearchBar onSearch={(value) => setSearch(value)} />

      {filteredDragons.length === 0 ? (
        <EmptyState message="No se encontraron dragones que coincidan con tu búsqueda." />
      ) : (
        <DragonList dragons={filteredDragons} />
      )}
    </div>
  );
}
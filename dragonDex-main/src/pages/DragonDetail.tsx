import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchDragonDetail } from '../services/DragonService';
import { useFavorites } from '../context/FavoritesContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function DragonDetail() {
  const { name } = useParams<{ name: string }>();
  
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    async function cargarDetalle() {
      if (!name) return;
      try {
        setLoading(true);
        const infoDragon = await fetchDragonDetail(name);
        setData(infoDragon);
      } catch (err: any) {
        setErrorMsg(err.message || 'Error al cargar la información del dragón.');
      } finally {
        setLoading(false);
      }
    }
    cargarDetalle();
  }, [name]);

  if (loading) return <Loader />;
  if (errorMsg) return <ErrorMessage message={errorMsg} />;
  if (!data) return null;

  const esFavorito = isFavorite(data.nombre);

  function handleFavoriteClick() {
    if (esFavorito) {
      removeFavorite(data.nombre);
    } else {
      addFavorite(data);
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:py-8">
      <div className="mb-6">
        <Link to="/" className="text-sm font-medium text-red-600 hover:underline inline-flex items-center gap-2">
          <i className="fas fa-arrow-left"></i> Volver a la lista
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="bg-neutral-50 p-6 flex flex-col items-center justify-center relative min-h-[300px]">
          <img 
            src={data.imagene} 
            alt={data.nombre} 
            className="w-full h-64 object-contain max-w-[280px]" 
          />
          <button
            onClick={handleFavoriteClick}
            className="absolute top-4 right-4 text-2xl p-2 text-gray-400 hover:scale-105 active:scale-95 transition-all"
            type="button"
          >
            <i className={esFavorito ? 'fas fa-heart text-red-500' : 'far fa-heart text-neutral-400'}></i>
          </button>
        </div>

        <div className="p-6 md:p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-extrabold text-neutral-800 capitalize tracking-tight mb-3">
              {data.nombre}
            </h1>
            
            <div className="flex gap-2 mb-6">
              {data.tipos?.map((tipo: string) => (
                <span 
                  key={tipo} 
                  className="px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-md bg-neutral-100 text-neutral-700 border border-neutral-200"
                >
                  {tipo}
                </span>
              ))}
            </div>

            <h2 className="text-base font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-4">
              Atributos Base
            </h2>

            <div className="space-y-4">
              {data.estadisticas?.map((item: any) => {
                const nombreStat = item.stat.name;
                if (['hp', 'attack', 'defense'].includes(nombreStat)) {
                  let etiqueta = 'Poder';
                  if (nombreStat === 'hp') etiqueta = 'Puntos de Vida';
                  if (nombreStat === 'attack') etiqueta = 'Ataque';
                  if (nombreStat === 'defense') etiqueta = 'Defensa';

                  const porcentaje = Math.min((item.base_stat / 150) * 100, 100);

                  return (
                    <div key={nombreStat} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium text-neutral-600">{etiqueta}</span>
                        <span className="font-bold text-neutral-800">{item.base_stat}</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div 
                          className="bg-red-500 h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${porcentaje}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
const API_URL = 'https://pokeapi.co/api/v2/pokemon'

export const fetchDragons = async () => {
    const respuesta = await fetch(`${API_URL}?limit=30`);

    if(!respuesta.ok) throw new Error("Error al cargar dragones")
    const data = await respuesta.json()

    const dragonesDetallados = await Promise.all(
        data.results.map(async (dragon: any) => {
            const res = await fetch(dragon.url)
            const detalles = await res.json()
            return {
                nombre: detalles.name,
                imagen: detalles.sprites.other['official-artwork'].front_default,
                tipos: detalles.types.map((t: any) => t.type.name),
                estadisticas: detalles.stats,
                id: detalles.id
            }
        })
    )

    return dragonesDetallados
 }


 export const fetchDragonDetail = async (name: any) => {
  const response = await fetch(`${API_URL}/${name}`);
  if (!response.ok) throw new Error('No se encontró el dragón');
  const detalles = await response.json();
  return {
    id: detalles.id,
    nombre: detalles.name,
    imagene: detalles.sprites.other['official-artwork'].front_default,
    tipos: detalles.types.map((t: any) => t.type.name),
    estadisticas: detalles.stats 
  };
};
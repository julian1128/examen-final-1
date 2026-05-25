import DragonCard from './DragonCard';

export default function DragonList({ dragons }: { dragons: any[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {dragons.map((dragon: any) => (
        <DragonCard key={dragon.nombre} dragon={dragon} />
      ))}
    </div>
  );
}
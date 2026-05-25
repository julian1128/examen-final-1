export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-4">
      <i className="fas fa-spinner fa-spin text-4xl text-red-500"></i>
      <p className="text-xl font-medium text-gray-600 animate-pulse">Cargando dragones...</p>
    </div>
  );
}
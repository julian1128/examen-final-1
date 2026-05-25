export default function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[30vh] p-6 text-center">
      <i className="fas fa-dragon text-5xl text-gray-300 mb-4"></i>
      <p className="text-lg text-gray-500 font-medium">{message}</p>
    </div>
  );
}
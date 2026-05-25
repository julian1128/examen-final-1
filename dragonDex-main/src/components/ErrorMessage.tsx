export default function ErrorMessage({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] p-6 bg-red-50 border border-red-200 rounded-xl max-w-md mx-auto text-center my-4">
      <i className="fas fa-exclamation-triangle text-4xl text-red-500 mb-3"></i>
      <h3 className="text-lg font-bold text-red-700 mb-1">¡Ha habido un error!</h3>
      <p className="text-sm text-red-600">{message}</p>
    </div>
  );
}
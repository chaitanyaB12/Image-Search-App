export default function Loading() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="space-y-4">
        <div className="flex gap-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
        <p className="text-center text-gray-500 text-sm">Loading images...</p>
      </div>
    </div>
  );
}
export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          📸 Real-Time Gallery
        </h1>
        <p className="text-gray-500 mt-1">Live emoji reactions & comments. Open 2 tabs to see real-time sync!</p>
      </div>
    </header>
  );
}

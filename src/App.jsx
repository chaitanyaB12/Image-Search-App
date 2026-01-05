import { useEffect, useState } from 'react';
import { useUserStore } from './store/useUserStore';
import Header from './Components/UI/Header';
import Gallery from './Components/Gallery/Gallery';


export default function App() {
  const [view, setView] = useState('gallery');

  useEffect(() => {
    useUserStore.getState().loadUser();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-4 my-6 sticky top-24 z-40">
          <button
            onClick={() => setView('gallery')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              view === 'gallery' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
            }`}
          >
            Gallery
          </button>
        </div>
      </div>
      {view === 'gallery' && <Gallery />}
    </div>
  );
}
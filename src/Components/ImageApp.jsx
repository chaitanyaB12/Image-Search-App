import axios from 'axios';
import React, { useState } from 'react';

function ImageApp() {
  const [search, setSearch] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = (e) => setSearch(e.target.value);

  const performSearch = async () => {
    if (!search.trim()) return;
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('https://api.unsplash.com/search/photos', {
        params: {
          query: search,
          per_page: 12,
          orientation: 'landscape',
        },
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_KEY}`, 
        },
      });
      
      if (response.data.results && response.data.results.length > 0) {
        setImages(response.data.results);
        console.log(' Unsplash loaded:', response.data.results.length, 'images');
      } else {
        setError('No images found. Try "nature", "city", or "ocean"');
      }
    } catch (err) {
      console.error(' Unsplash Error:', err.response?.status, err.message);
      if (err.response?.status === 429) {
        setError('Rate limit hit (50/hr). Wait 1hr or get new key at unsplash.com/developers');
      } else if (err.response?.status === 401) {
        setError('Invalid key. Register new at unsplash.com/developers');
      } else {
        setError('Network error. Check connection.');
      }
    }
    setLoading(false);
  };

  return (
    <div className="bg-linear-to-br from-orange-50 to-amber-100 min-h-screen py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black bg-linear-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-4">
          Unsplash Images
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Powered by Unsplash API • Type & Search for stunning photos
        </p>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12 max-w-2xl mx-auto">
        <input
          className="flex-1 p-4 text-lg border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-300 shadow-xl transition-all"
          type="text"
          placeholder="nature, city, ocean, abstract..."
          value={search}
          onChange={handleSearch}
          onKeyDown={(e) => e.key === 'Enter' && performSearch()}
        />
        <button
          className="px-10 py-4 bg-linear-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-lg rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300 whitespace-nowrap"
          onClick={performSearch}
          disabled={loading || !search.trim()}
        >
          {loading ? '🔍 Searching...' : 'Search Unsplash'}
        </button>
      </div>

      {error && (
        <div className="max-w-2xl mx-auto text-center py-8 px-6 bg-red-50 border-2 border-red-200 rounded-2xl shadow-lg">
          <p className="text-lg font-semibold text-red-800 mb-2">{error}</p>
          <button 
            onClick={() => window.open('https://unsplash.com/developers', '_blank')}
            className="text-orange-600 hover:text-orange-700 underline font-medium"
          >
            Get New Key →
          </button>
        </div>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {images.map((image) => (
            <a 
              key={image.id} 
              href={image.links.html} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group block bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={image.urls.regular || image.urls.small}
                  alt={image.alt_description || image.description}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 line-clamp-2 mb-2 group-hover:text-orange-600 transition-colors">
                  {image.alt_description || image.description || 'Beautiful photo'}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>by</span>
                  <span className="font-semibold">{image.user.name}</span>
                  <span>• {image.likes} ❤️</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}

      {images.length === 0 && search && !loading && !error && (
        <div className="text-center py-20">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-linear-to-r from-orange-400 to-amber-400 animate-pulse flex items-center justify-center">
            <span className="text-2xl">🖼️</span>
          </div>
          <p className="text-2xl font-semibold text-gray-600 mb-2">No results for "{search}"</p>
          <p className="text-lg text-gray-500">Try popular terms: nature, city, ocean, portrait</p>
        </div>
      )}
    </div>
  );
}

export default ImageApp;

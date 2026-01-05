import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAppStore } from '../../store/useAppStore';
import { useUserStore } from '../../store/useUserStore';
import ImageCard from './ImageCard';
import ImageModal from './ImageModal';

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const selectedImage = useAppStore((state) => state.selectedImage);
  const setSelectedImage = useAppStore((state) => state.setSelectedImage);
  const user = useUserStore((state) => state.user);

  // Stable Fetch Function
  const fetchImages = useCallback(async () => {
    setLoading(true);
    try {
      let url = 'https://api.unsplash.com/photos/random';
      let params = { count: 12, orientation: 'landscape' };

      if (searchQuery) {
        url = 'https://api.unsplash.com/search/photos';
        params = { query: searchQuery, per_page: 12, orientation: 'landscape' };
      }

      const response = await axios.get(url, {
        params,
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_KEY}`,
        },
      });

      const data = searchQuery ? response.data.results : response.data;
      setImages(Array.isArray(data) ? data : [data]);
    } catch (error) {
      console.error('Failed to fetch images:', error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  //  Initialize User and Fetch Data
  useEffect(() => {
    useUserStore.getState().loadUser();
    fetchImages();
  }, [fetchImages]); 

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchTerm);
  };

  //  Fixed Load More with Duplicate ID Filtering
  const handleLoadMore = async () => {
    try {
      const isSearch = searchQuery.length > 0;
      const url = isSearch ? 'https://api.unsplash.com/search/photos' : 'https://api.unsplash.com/photos/random';
      
      const params = isSearch 
        ? { query: searchQuery, per_page: 12, page: Math.ceil(images.length / 12) + 1 }
        : { count: 12, orientation: 'landscape' };

      const response = await axios.get(url, {
        params,
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_KEY}`,
        },
      });

      const incomingData = isSearch ? response.data.results : response.data;
      const newImages = Array.isArray(incomingData) ? incomingData : [incomingData];

      setImages((prevImages) => {
        // Create a Set of existing IDs to check for duplicates
        const existingIds = new Set(prevImages.map((img) => img.id));
        
        // Only keep images that are not already in our state
        const uniqueNewImages = newImages.filter((img) => !existingIds.has(img.id));
        
        return [...prevImages, ...uniqueNewImages];
      });
    } catch (error) {
      console.error('Failed to fetch more images:', error);
    }
  };

  if (!user) return <div className="text-center py-12 font-medium">Loading user session...</div>;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Search Header */}
        <div className="mb-10 flex flex-col items-center">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Explore Gallery</h1>
          <form onSubmit={handleSearchSubmit} className="w-full max-w-lg flex gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for 'Mountains', 'City', 'Abstract'..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95"
            >
              Search
            </button>
          </form>
          {searchQuery && (
            <p className="mt-4 text-gray-500 italic">Showing results for "{searchQuery}"</p>
          )}
        </div>

        {loading ? (
          <div className="flex flex-col items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-500">Fetching images...</p>
          </div>
        ) : (
          <>
            {images.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {images.map((image) => (
                  <ImageCard
                    key={image.id}
                    image={image}
                    onImageClick={() => setSelectedImage(image)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-500">
                No images found. Try a different search term!
              </div>
            )}

            {images.length > 0 && (
              <div className="flex justify-center mt-12 pb-10">
                <button
                  onClick={handleLoadMore}
                  className="px-10 py-3 bg-gray-900 text-white rounded-lg hover:bg-black transition-colors font-semibold shadow-lg active:scale-95"
                >
                  Load More Images
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {selectedImage && <ImageModal image={selectedImage} />}
    </>
  );
}
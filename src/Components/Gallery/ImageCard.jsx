export default function ImageCard({ image, onImageClick }) {


  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer group">
      <div 
        className="relative h-64 overflow-hidden bg-gray-100" 
        onClick={onImageClick}
      >
        <img
          src={image.urls.regular}
          alt={image.alt_description || 'Gallery Image'}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
      </div>

      <div className="p-4">
        <h3 className="font-bold text-gray-800 line-clamp-1 text-sm mb-1">
          {image.alt_description || 'Untitled Artwork'}
        </h3>
        <p className="text-xs text-gray-500 font-medium">
          by <span className="text-gray-700">{image.user.name}</span>
        </p>
      </div>
    </div>
  );
}
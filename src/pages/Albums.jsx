import { useState, useEffect } from 'react';
import axios from 'axios';
import { Image as ImageIcon, ChevronDown, ChevronUp } from 'lucide-react';

const Albums = () => {
  const [albums, setAlbums] = useState([]);
  const [photos, setPhotos] = useState({});
  const [loading, setLoading] = useState(true);
  const [expandedAlbumId, setExpandedAlbumId] = useState(null);
  const [loadingPhotos, setLoadingPhotos] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);
  const [visiblePhotosCount, setVisiblePhotosCount] = useState({});

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/albums');
        setAlbums(response.data.slice(0, 50));
      } catch (error) {
        console.error("Error fetching albums", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAlbums();
  }, []);

  const handleAlbumClick = async (albumId) => {
    if (expandedAlbumId === albumId) {
      setExpandedAlbumId(null);
      return;
    }

    setExpandedAlbumId(albumId);

    if (!photos[albumId]) {
      setLoadingPhotos(true);
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/albums/${albumId}/photos`);
        setPhotos(prev => ({ ...prev, [albumId]: response.data }));
      } catch (error) {
        console.error("Error fetching photos", error);
      } finally {
        setLoadingPhotos(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <section className="bg-transparent py-16 transition-colors duration-300">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Photo Albums
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            Explore diverse photo collections from our community.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {albums.slice(0, visibleCount).map(album => (
            <div 
              key={album.id} 
              className="group overflow-hidden rounded-2xl border border-border-primary bg-bg-card shadow-sm transition-all hover:border-blue-200 dark:hover:border-blue-500 hover:shadow-md"
            >
              <div 
                className="cursor-pointer p-6 sm:p-8"
                onClick={() => handleAlbumClick(album.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold capitalize leading-tight text-text-primary transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {album.title}
                  </h3>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-secondary text-text-secondary group-hover:bg-blue-50 dark:group-hover:bg-blue-900/40 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {expandedAlbumId === album.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border-primary pt-4 text-sm font-semibold text-blue-600 dark:text-blue-400">
                  <div className="flex items-center gap-2">
                    <ImageIcon size={18} className={expandedAlbumId === album.id ? "text-blue-500" : ""} />
                    {photos[album.id] ? `Showing ${Math.min(visiblePhotosCount[album.id] || 10, photos[album.id].length)} of ${photos[album.id].length} Photos` : 'View Photos'}
                  </div>
                </div>
              </div>
              
              {/* Dynamic Photos Section */}
              {expandedAlbumId === album.id && (
                <div className="bg-bg-secondary/50 px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
                  {loadingPhotos && !photos[album.id] ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="h-6 w-6 animate-spin rounded-full border-3 border-blue-600 border-t-transparent"></div>
                    </div>
                  ) : (
                    <div className="pt-4">
                      {photos[album.id]?.length > 0 ? (
                        <>
                          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {photos[album.id].slice(0, visiblePhotosCount[album.id] || 10).map((photo) => (
                              <div 
                                key={photo.id} 
                                className="group/photo relative aspect-square overflow-hidden rounded-xl bg-bg-secondary"
                              >
                                <img 
                                  src={`https://picsum.photos/seed/${photo.id}/200`} 
                                  alt={photo.title}
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover/photo:scale-110"
                                  loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-300 group-hover/photo:opacity-100 flex items-end p-2">
                                  <p className="text-white text-xs font-medium line-clamp-2">{photo.title}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          {(visiblePhotosCount[album.id] || 10) < photos[album.id].length && (
                            <div className="flex justify-center mt-6">
                              <button
                                onClick={() => setVisiblePhotosCount(prev => ({ ...prev, [album.id]: (prev[album.id] || 10) + 10 }))}
                                className="rounded-full bg-blue-50 dark:bg-blue-900/20 px-5 py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 transition-all hover:bg-blue-100 dark:hover:bg-blue-900/40 hover:shadow-sm focus:outline-none"
                              >
                                Load More Photos
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <p className="text-center text-text-secondary py-4">No photos available.</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {visibleCount < albums.length && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setVisibleCount(prev => prev + 10)}
              className="rounded-full bg-bg-card px-8 py-3.5 text-sm font-bold text-blue-600 dark:text-blue-400 shadow-sm border border-border-primary transition-all hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-bg-secondary hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20"
            >
              Load More Albums
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Albums;

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Image as ImageIcon, ChevronDown, ChevronUp, ExternalLink, User, Plus, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Albums = () => {
  const [albums, setAlbums] = useState([]);
  const [photos, setPhotos] = useState({});
  const [loading, setLoading] = useState(true);
  const [expandedAlbumId, setExpandedAlbumId] = useState(null);
  const [loadingPhotos, setLoadingPhotos] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);
  const [visiblePhotosCount, setVisiblePhotosCount] = useState({});

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/albums');
        setAlbums(response.data.slice(0, 50));
      } catch (error) {
        console.error("Error fetching albums", error);
      } finally {
        setTimeout(() => setLoading(false), 800); // Slight delay for smoother transition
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg-primary">
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="h-16 w-16 rounded-full border-4 border-blue-600/20 border-t-blue-600"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Sparkles className="text-blue-600" size={24} />
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-bg-primary min-h-screen py-24 transition-colors duration-500 overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Premium Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-24 text-center relative"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 100 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1 bg-blue-600 mx-auto mb-8 rounded-full"
          />
          <p className="text-xs font-black uppercase tracking-[0.5em] text-blue-600 dark:text-blue-400 mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-blue-600/30"></span>
            Curated Masterpieces
            <span className="h-px w-8 bg-blue-600/30"></span>
          </p>
          <h2 className="text-5xl font-extrabold tracking-tight text-text-primary sm:text-7xl lg:text-8xl max-w-4xl mx-auto mb-8 leading-[1.1]">
            The <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-400 italic">Visionary</span> Gallery
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg font-medium opacity-80 leading-relaxed">
            Immerse yourself in a meticulously curated collection of visual stories, where every album is a journey through light and perspective.
          </p>
        </motion.div>

        {/* 3D Interactive Gallery Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
        >
          {albums.slice(0, visibleCount).map((album, index) => {
            const isExpanded = expandedAlbumId === album.id;
            
            return (
              <motion.div 
                key={album.id} 
                variants={itemVariants}
                layout
                className={`group relative flex flex-col items-center pointer-events-auto ${isExpanded ? 'col-span-full' : ''}`}
              >
                {/* Album Cover Card */}
                <motion.div 
                  layoutId={`album-card-${album.id}`}
                  whileHover={!isExpanded ? { 
                    scale: 1.02,
                    rotateY: 5,
                    rotateX: -5,
                    z: 50,
                  } : {}}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`relative w-full overflow-hidden rounded-2xl border border-border-primary bg-bg-card transition-shadow duration-500 cursor-pointer shadow-2xl shadow-black/5 hover:shadow-blue-500/10 ${isExpanded ? 'aspect-video sm:aspect-21/9 z-10' : 'aspect-3/4'}`}
                  onClick={() => handleAlbumClick(album.id)}
                  style={{ perspective: "1000px" }}
                >
                  <img 
                    src={`https://picsum.photos/seed/${album.id + 100}/1200/800`} 
                    alt={album.title}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  
                  {/* Glassmorphism Overlay */}
                  <div className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 ${isExpanded ? 'opacity-60' : 'opacity-100'}`}></div>
                  
                  {/* Content Overlay */}
                  <div className={`absolute inset-0 flex flex-col justify-end p-8 text-white transition-transform duration-500 ${isExpanded ? 'scale-105' : ''}`}>
                    <div className="flex items-center gap-3 mb-4">
                       <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/50">
                          <ImageIcon size={14} className="text-white" />
                       </div>
                       <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Vault #{album.id}</span>
                    </div>
                    <h3 className={`font-black capitalize leading-tight mb-4 transition-all duration-300 ${isExpanded ? 'text-4xl sm:text-6xl mb-6' : 'text-2xl group-hover:text-blue-400'}`}>
                      {album.title}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-gray-400 font-bold tracking-wide uppercase">
                        <div className="flex items-center gap-2">
                          <User size={14} />
                          <span>Artist {album.userId}</span>
                        </div>
                        <div className="h-1 w-1 rounded-full bg-gray-600"></div>
                        <span>50 Masterpieces</span>
                    </div>
                  </div>

                  {/* Expand Indicator - Premium Button */}
                  <motion.div 
                     animate={{ rotate: isExpanded ? 180 : 0 }}
                     className="absolute top-8 right-8 h-12 w-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-blue-600 group-hover:border-blue-500 hover:scale-110 shadow-2xl"
                  >
                    {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </motion.div>
                </motion.div>

                {/* Photos Grid - Only shown when expanded */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 48 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      className="w-full overflow-hidden"
                    >
                      <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between border-b border-border-primary pb-8 gap-6">
                        <div>
                          <motion.h4 
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="text-3xl font-black text-text-primary tracking-tighter"
                          >
                            Collection Preview
                          </motion.h4>
                          <p className="text-text-secondary text-sm font-semibold mt-2 flex items-center gap-2 italic">
                            <Sparkles size={14} className="text-blue-500" />
                            Displaying a curated selection of unique works
                          </p>
                        </div>
                        <div className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-600/20">
                           <Plus size={16} /> Total {photos[album.id]?.length || 0} Assets
                        </div>
                      </div>

                      {loadingPhotos && !photos[album.id] ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                           {[...Array(12)].map((_, i) => (
                             <div key={i} className="aspect-square rounded-2xl bg-bg-secondary animate-pulse relative overflow-hidden">
                               <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
                             </div>
                           ))}
                        </div>
                      ) : (
                        <motion.div 
                          layout
                          initial="hidden"
                          animate="visible"
                          variants={{
                            visible: { transition: { staggerChildren: 0.05 } }
                          }}
                          className="space-y-16"
                        >
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                            {photos[album.id]?.slice(0, visiblePhotosCount[album.id] || 12).map((photo) => (
                              <motion.div 
                                key={photo.id} 
                                variants={{
                                  hidden: { scale: 0.8, opacity: 0 },
                                  visible: { scale: 1, opacity: 1 }
                                }}
                                whileHover={{ y: -8, scale: 1.05 }}
                                className="group/photo relative aspect-square overflow-hidden rounded-2xl bg-bg-secondary shadow-lg hover:shadow-blue-500/20 transition-all duration-500 group-hover:z-10"
                              >
                                <img 
                                  src={`https://picsum.photos/seed/${photo.id}/600`} 
                                  alt={photo.title}
                                  className="h-full w-full object-cover transition-transform duration-1000 group-hover/photo:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 opacity-0 group-hover/photo:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                                   <div className="transform translate-y-4 group-hover/photo:translate-y-0 transition-transform duration-500">
                                     <p className="text-[10px] text-white font-black uppercase tracking-tighter mb-3 line-clamp-1">{photo.title}</p>
                                     <button className="h-10 w-full rounded-xl bg-white text-blue-600 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-colors shadow-lg">
                                        <ExternalLink size={14} /> Details
                                     </button>
                                   </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                          
                          {/* Load More Photos Button */}
                          {(visiblePhotosCount[album.id] || 12) < (photos[album.id]?.length || 0) && (
                            <div className="flex justify-center pt-4">
                               <button
                                 onClick={() => setVisiblePhotosCount(prev => ({ ...prev, [album.id]: (prev[album.id] || 12) + 12 }))}
                                 className="px-10 py-5 rounded-2xl bg-bg-card border-2 border-border-primary text-text-primary text-[10px] font-black uppercase tracking-[0.2em] hover:border-blue-600 hover:text-blue-600 transition-all duration-300 active:scale-95 shadow-xl"
                               >
                                 Load More Masterpieces
                               </button>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Load More Albums Button */}
        {visibleCount < albums.length && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-32 flex justify-center"
          >
            <button
              onClick={() => setVisibleCount(prev => prev + 12)}
              className="group relative flex items-center gap-8 rounded-full bg-text-primary dark:bg-white px-16 py-7 text-[10px] font-black uppercase tracking-[0.3em] text-white dark:text-bg-primary shadow-2xl transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Discover More Collections</span>
              <Plus size={18} className="relative z-10 text-blue-500 group-hover:rotate-90 transition-transform duration-700" />
              <div className="absolute inset-0 rounded-full bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 opacity-10"></div>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Albums;

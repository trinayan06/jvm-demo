import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearchPlus } from 'react-icons/fa';
import { gallery } from '../data/gallery';
import GalleryLightbox from '../components/GalleryLightbox';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter gallery items
  const filteredGallery = activeFilter === 'all'
    ? gallery
    : gallery.filter(item => item.category === activeFilter);

  // Filter tab buttons
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'events', label: 'Events' },
    { key: 'sports', label: 'Sports' },
    { key: 'classrooms', label: 'Classrooms' },
    { key: 'cultural', label: 'Cultural' },
    { key: 'results', label: 'Results' }
  ];

  // Lightbox handlers
  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % filteredGallery.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + filteredGallery.length) % filteredGallery.length);
  };

  return (
    <div className="py-16 px-6 md:px-12 bg-gray-50 border-b border-gray-100">
      
      {/* Section Header */}
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <span className="text-[#1A6FB5] font-display font-extrabold uppercase tracking-widest text-xs block mb-2">
          JVM Media
        </span>
        <h2 className="text-[#1A1A2E] text-3xl md:text-4xl font-black">
          📸 Our Gallery
        </h2>
        <div className="w-16 h-[3px] bg-[#1A6FB5] mx-auto mt-3 rounded" />
        <p className="text-gray-500 font-sans text-sm md:text-base mt-4 leading-relaxed">
          Explore snapshots of our campus life, cultural programs, sports meets, and classroom achievements.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-wrap justify-center gap-2 bg-white p-4 rounded-2xl shadow-sm border border-gray-150">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-6 py-2 rounded-xl font-display font-bold text-sm md:text-base transition-all duration-300 cursor-pointer ${
                activeFilter === filter.key
                  ? 'bg-[#1A6FB5] text-white shadow-md shadow-[#1A6FB5]/20 scale-105'
                  : 'bg-[#D6EAF8]/40 text-[#1A6FB5] hover:bg-[#D6EAF8]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Image Grid */}
      <div className="max-w-7xl mx-auto">
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(index)}
                className="relative overflow-hidden rounded-2xl shadow-md cursor-pointer group h-72 border border-gray-100 bg-white"
              >
                <img 
                  src={item.src} 
                  alt={item.caption} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Gold Overlay Tint on Hover */}
                <div className="absolute inset-0 bg-[#D4A017]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6 z-10">
                  <FaSearchPlus className="text-white text-3xl mb-3 transform scale-75 group-hover:scale-100 transition-transform duration-300" />
                  <p className="text-white font-display font-bold text-lg leading-snug">
                    {item.caption}
                  </p>
                  <span className="text-white/80 text-xs mt-2 uppercase font-bold tracking-widest font-sans">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredGallery.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-150">
            <p className="text-gray-400 font-sans text-lg">No images available for this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <GalleryLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        currentImage={filteredGallery[currentIndex]}
        onPrev={handlePrev}
        onNext={handleNext}
      />

    </div>
  );
}

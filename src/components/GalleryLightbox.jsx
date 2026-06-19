import React, { useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function GalleryLightbox({ isOpen, onClose, currentImage, onPrev, onNext }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !currentImage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10 select-none"
      >
        {/* Backdrop Close */}
        <div className="absolute inset-0 cursor-default" onClick={onClose}></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white hover:text-[#D4A017] text-3xl transition-colors p-3 z-50 cursor-pointer bg-black/40 rounded-full hover:scale-105"
          title="Close (Esc)"
        >
          <FaTimes />
        </button>

        {/* Left Control */}
        <button
          onClick={onPrev}
          className="absolute left-4 md:left-8 text-white hover:text-[#D4A017] text-3xl md:text-5xl transition-colors p-4 z-50 cursor-pointer bg-black/25 hover:bg-black/55 rounded-full"
          title="Previous (Arrow Left)"
        >
          <FaChevronLeft />
        </button>

        {/* Image Content Container */}
        <motion.div
          key={currentImage.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-4xl max-h-[85vh] flex flex-col items-center justify-center z-40 px-2"
        >
          <img
            src={currentImage.src}
            alt={currentImage.caption || "Gallery Image"}
            className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border-2 border-white/10"
          />
          {currentImage.caption && (
            <div className="bg-black/60 backdrop-blur-sm px-6 py-2.5 rounded-full mt-4 max-w-lg border border-white/5">
              <p className="text-white text-center font-display font-medium text-sm md:text-base">
                {currentImage.caption}
              </p>
            </div>
          )}
        </motion.div>

        {/* Right Control */}
        <button
          onClick={onNext}
          className="absolute right-4 md:right-8 text-white hover:text-[#D4A017] text-3xl md:text-5xl transition-colors p-4 z-50 cursor-pointer bg-black/25 hover:bg-black/55 rounded-full"
          title="Next (Arrow Right)"
        >
          <FaChevronRight />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toppers } from '../data/toppers';
import TopperCard from '../components/TopperCard';

export default function Toppers() {
  const [activeTab, setActiveTab] = useState(10); // Default to Class 10

  // Filter toppers based on class selection
  const filteredToppers = toppers
    .filter((student) => student.class === activeTab)
    .sort((a, b) => a.rank - b.rank);

  // Class tab buttons array [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
  const classesList = Array.from({ length: 10 }, (_, i) => 10 - i);

  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      } 
    },
  };

  return (
    <div className="py-16 px-6 md:px-12 bg-white border-b border-gray-100">
      
      {/* Section Header */}
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <span className="text-[#D4A017] font-display font-extrabold uppercase tracking-widest text-xs block mb-2">
          JVM Leaderboard
        </span>
        <h2 className="text-[#1A1A2E] text-3xl md:text-4xl font-black">
          🏆 Top Rank Holders
        </h2>
        <div className="w-16 h-[3px] bg-[#D4A017] mx-auto mt-3 rounded" />
        <p className="text-gray-500 font-sans text-sm md:text-base mt-4 leading-relaxed">
          Celebrating our students' hard work and academic accomplishments. Select a class tab to view the toppers.
        </p>
      </div>

      {/* Class Selector Tabs */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-wrap justify-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-150">
          {classesList.map((classNum) => (
            <button
              key={classNum}
              onClick={() => setActiveTab(classNum)}
              className={`px-5 py-2.5 rounded-xl font-display font-bold text-sm md:text-base transition-all duration-300 cursor-pointer shadow-sm ${
                activeTab === classNum
                  ? 'bg-[#D4A017] text-white scale-105 shadow-md shadow-[#D4A017]/20'
                  : 'bg-[#D6EAF8] text-[#1A6FB5] hover:bg-[#1A6FB5] hover:text-white'
              }`}
            >
              Class {classNum}
            </button>
          ))}
        </div>
      </div>

      {/* Toppers Cards Grid */}
      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {filteredToppers.map((student) => (
              <motion.div key={student.id} variants={cardVariants}>
                <TopperCard topper={student} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredToppers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 font-sans text-lg">No toppers found for this class.</p>
          </div>
        )}
      </div>

    </div>
  );
}

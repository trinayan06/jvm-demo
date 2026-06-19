import React from 'react';
import { FaBook, FaMicroscope, FaRunning, FaChalkboardTeacher, FaMusic, FaShieldAlt } from 'react-icons/fa';
import { facilities } from '../data/facilities';
import FlipCard from '../components/FlipCard';

// Icon Map Utility
const iconMap = {
  FaBook: FaBook,
  FaMicroscope: FaMicroscope,
  FaRunning: FaRunning,
  FaChalkboardTeacher: FaChalkboardTeacher,
  FaMusic: FaMusic,
  FaShieldAlt: FaShieldAlt
};

function FacilityCardWrapper({ facility, index }) {
  const IconComponent = iconMap[facility.iconName] || FaBook;

  return (
    <div className="w-full">
      <FlipCard heightClass="h-[300px]" className="w-full">
        
        {/* Front Content: Gold icon + facility name + tagline with light blue bg */}
        <div className="bg-[#D6EAF8] p-8 flex flex-col items-center justify-center text-center h-full gap-4">
          <div className="text-[#D4A017] text-5xl md:text-6xl bg-white p-4 rounded-2xl shadow-sm border border-white/40">
            <IconComponent />
          </div>
          <div>
            <h3 className="font-display font-black text-xl text-[#0D3B6E] tracking-wide">
              {facility.name}
            </h3>
            <p className="text-gray-500 font-semibold text-xs md:text-sm font-sans mt-1.5 px-3 leading-snug">
              {facility.tagline}
            </p>
          </div>
          <span className="text-[10px] uppercase font-black text-[#1A6FB5] tracking-widest mt-2 animate-pulse">
            Click to Flip
          </span>
        </div>

        {/* Back Content: Description + white bg + blue text */}
        <div className="bg-white p-8 flex flex-col items-center justify-center text-center h-full border-2 border-[#D4A017] gap-3">
          <h3 className="font-display font-black text-[#1A6FB5] text-lg uppercase tracking-wide">
            {facility.name} Details
          </h3>
          <p className="text-gray-700 font-sans text-sm md:text-base leading-relaxed px-2">
            {facility.description}
          </p>
          <div className="w-8 h-1 bg-[#D4A017] rounded mt-2"></div>
        </div>

      </FlipCard>
    </div>
  );
}

export default function Facilities() {
  return (
    <div className="py-16 px-6 md:px-12 bg-white border-b border-gray-100">
      
      {/* Section Header */}
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <span className="text-[#1A6FB5] font-display font-extrabold uppercase tracking-widest text-xs block mb-2">
          Campus & Infrastructure
        </span>
        <h2 className="text-[#1A1A2E] text-3xl md:text-4xl font-black">
          Our Facilities
        </h2>
        <div className="w-16 h-[3px] bg-[#1A6FB5] mx-auto mt-3 rounded" />
        <p className="text-gray-500 font-sans text-sm md:text-base mt-4 leading-relaxed">
          Explore the resources and infrastructure that support our student growth and enrich the educational journey.
        </p>
      </div>

      {/* Facilities Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <FacilityCardWrapper key={facility.id} facility={facility} index={index} />
          ))}
        </div>
      </div>

    </div>
  );
}

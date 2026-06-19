import React from 'react';

export default function TopperCard({ topper }) {
  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return "🥇";
      case 2:
        return "🥈";
      case 3:
        return "🥉";
      default:
        return `#${rank}`;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden relative group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Top Strip */}
      <div className="h-3.5 bg-[#D6EAF8]"></div>

      {/* Rank Badge */}
      <div className="absolute top-5 right-5 text-3xl select-none" title={`Rank ${topper.rank}`}>
        {getRankBadge(topper.rank)}
      </div>

      <div className="p-6 flex flex-col items-center text-center">
        {/* Photo Container */}
        <div className="relative mb-4">
          <img
            src={topper.photo || `https://picsum.photos/200?random=${topper.id}`}
            alt={topper.name}
            className="w-[100px] h-[100px] rounded-full object-cover border-4 border-[#D4A017] shadow-sm bg-gray-50 group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Student Details */}
        <h4 className="text-[#1A1A2E] font-display font-bold text-lg leading-tight group-hover:text-[#1A6FB5] transition-colors duration-200">
          {topper.name}
        </h4>
        <p className="text-gray-500 font-semibold text-sm mt-1">
          Class {topper.class} • Section {topper.section}
        </p>

        {/* Score and Year */}
        <div className="mt-4 bg-[#FDF3D0] px-5 py-2 rounded-xl border border-[#D4A017]/25 flex flex-col items-center">
          <span className="text-[#D4A017] text-2xl font-display font-black leading-none">{topper.percentage}%</span>
          <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mt-1">
            Academic Year {topper.year || 2024}
          </span>
        </div>
      </div>
    </div>
  );
}

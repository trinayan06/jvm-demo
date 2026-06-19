import React from 'react';

export default function NewsTicker() {
  const text = "📢 Admissions Open 2025-26 | Annual Sports Day - 15th July | Board Results 2024: 100% Pass Rate | Welcome to Jyoti Vidyamandir! — ";

  return (
    <div className="bg-[#FDF3D0] border-l-4 border-[#D4A017] py-2.5 px-4 shadow-sm overflow-hidden flex items-center select-none relative z-40">
      <div className="bg-[#D4A017] text-white px-2 py-0.5 text-xs font-bold font-display rounded mr-4 shadow-sm flex-shrink-0 animate-pulse">
        ANNOUNCEMENT
      </div>
      <div className="marquee-container w-full">
        <div className="marquee-content text-[#1A1A2E] font-semibold text-sm md:text-base flex gap-8">
          <span>{text}</span>
          <span>{text}</span>
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
    </div>
  );
}

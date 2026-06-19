import React, { useState } from 'react';

/**
 * Reusable FlipCard component for 3D card flip effects.
 * Expects exactly two children:
 * - Children[0] (Front Content)
 * - Children[1] (Back Content)
 */
export default function FlipCard({ children, className = "", heightClass = "h-[280px]" }) {
  const [isFlipped, setIsFlipped] = useState(false);

  if (React.Children.count(children) !== 2) {
    console.warn("FlipCard requires exactly two child elements (Front and Back content).");
    return null;
  }

  const [front, back] = React.Children.toArray(children);

  return (
    <div
      className={`perspective-1000 w-full ${heightClass} cursor-pointer group ${className}`}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Side */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-md bg-white border border-gray-100">
          {front}
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl overflow-hidden shadow-md bg-[#D4A017]">
          {back}
        </div>
      </div>
    </div>
  );
}

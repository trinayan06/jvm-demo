import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaBookOpen, FaBullseye, FaEye, FaGem, FaQuoteLeft } from 'react-icons/fa';
import logo from '../assets/logo.png';

// Reusable Alternating Card Component
function AboutCard({ card, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const Icon = card.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -80 : 80 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-white p-8 rounded-2xl shadow-md border-l-8 border-[#D4A017] flex flex-col md:flex-row gap-6 items-start hover:shadow-lg transition-shadow duration-300"
    >
      <div className="bg-[#D6EAF8] p-4 rounded-xl text-[#1A6FB5] text-3xl flex-shrink-0">
        <Icon />
      </div>
      <div>
        <h3 className="font-display font-black text-[#1A1A2E] text-xl md:text-2xl mb-2">
          {card.title}
        </h3>
        <p className="text-gray-600 font-sans leading-relaxed text-sm md:text-base">
          {card.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const cards = [
    {
      title: "Our Story",
      icon: FaBookOpen,
      description: "Founded in 2016 in the scenic rural locale of Natun Boroighat, Assam, Jyoti Vidyamandir began with a simple dream: to make high-quality general education accessible to every family in the region. What started as a modest block of classrooms has now grown into a thriving institution serving over 500 active students, consistently recording 100% board success rates."
    },
    {
      title: "Our Mission",
      icon: FaBullseye,
      description: "Our mission is to cultivate intellectual curiosity, emotional strength, and social responsibility in each child. We aim to bridge the rural-urban education gap by integrating modern smart classroom technologies and hands-on laboratory learning, all while keeping our tuition affordable and accessible."
    },
    {
      title: "Our Vision",
      icon: FaEye,
      description: "To be recognized as Assam's leading model rural school, creating well-rounded individuals who possess strong values, a scientific mindset, and a lifelong passion for learning, eventually contributing to the progress of our state and country."
    },
    {
      title: "Our Values",
      icon: FaGem,
      description: "At the heart of Jyoti Vidyamandir are our core values: Discipline, Integrity, Academic Excellence, and Empathy. We encourage students to uphold moral principles, show respect for traditional cultures, and care deeply for the natural environment around them."
    }
  ];

  return (
    <div className="py-16 px-6 md:px-12 bg-gray-50 border-b border-gray-100">

      {/* Section Header */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <span className="text-[#1A6FB5] font-display font-extrabold uppercase tracking-widest text-xs block mb-2">
          Who We Are
        </span>
        <h2 className="text-[#1A1A2E] text-3xl md:text-4xl font-black">
          About Jyoti Vidyamandir
        </h2>
        <div className="w-16 h-[3px] bg-[#1A6FB5] mx-auto mt-3 rounded" />
        <p className="text-gray-500 font-sans text-sm md:text-base mt-4 leading-relaxed">
          Discover our story, our core values, and our commitment to bringing out the best in every student in Natun Boroighat.
        </p>
      </div>

      {/* Alternating Scroll-in Cards */}
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {cards.map((card, index) => (
          <AboutCard key={index} card={card} index={index} />
        ))}
      </div>

      {/* Principal's Message Box */}
      <div className="max-w-5xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-[#FDF3D0] rounded-3xl p-8 md:p-12 border border-[#D4A017]/30 shadow-xl relative overflow-hidden"
        >
          {/* Quote Icon */}
          <div className="absolute top-6 right-6 text-7xl text-[#D4A017]/15">
            <FaQuoteLeft />
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
            {/* Principal Photo Placeholder */}
            <div className="flex-shrink-0">
              <img
                src="https://picsum.photos/300/300?random=88"
                alt="Principal"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-lg bg-gray-50"
              />
            </div>

            {/* Quote and Details */}
            <div className="flex flex-col">
              <h3 className="font-display font-black text-[#0D3B6E] text-2xl mb-4">
                Message from the Principal
              </h3>
              <blockquote className="text-gray-700 italic font-sans leading-relaxed text-base mb-6">
                "Welcome to Jyoti Vidyamandir. We believe education extends beyond books. It lies in building character, values, and curiosity. Our location in Natun Boroighat provides a peaceful environment where kids can focus and learn. We are proud of our 100% board results, but we are even prouder of the responsible citizens our children grow up to be."
              </blockquote>
              <div>
                <span className="block font-display font-bold text-[#1A1A2E] text-lg">
                  Sanjeev Upadhyay
                </span>
                <span className="block text-gray-500 font-sans text-sm font-semibold">
                  Principal, Jyoti Vidyamandir
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
}

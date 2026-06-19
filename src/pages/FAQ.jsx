import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqs } from '../data/faqs';

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border border-gray-150 rounded-2xl overflow-hidden shadow-sm bg-white transition-shadow duration-300 hover:shadow-md">
      {/* Header Button */}
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-5 text-left font-display font-bold text-base md:text-lg transition-all duration-300 cursor-pointer ${
          isOpen
            ? 'bg-[#D4A017] text-white shadow-md'
            : 'bg-[#D6EAF8]/30 text-[#1A1A2E] hover:bg-[#D6EAF8]/70'
        }`}
      >
        <span className="leading-tight">{faq.question}</span>
        <span className="text-2xl font-black leading-none ml-4 flex-shrink-0">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      {/* Expandable Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden bg-white"
          >
            <div className="p-6 border-l-4 border-[#D4A017] text-gray-700 font-sans leading-relaxed text-sm md:text-base">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="py-16 px-6 md:px-12 bg-gray-50 border-b border-gray-100">
      
      {/* Section Header */}
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <span className="text-[#1A6FB5] font-display font-extrabold uppercase tracking-widest text-xs block mb-2">
          Help & Info
        </span>
        <h2 className="text-[#1A1A2E] text-3xl md:text-4xl font-black">
          Frequently Asked Questions
        </h2>
        <div className="w-16 h-[3px] bg-[#1A6FB5] mx-auto mt-3 rounded" />
        <p className="text-gray-500 font-sans text-sm md:text-base mt-4 leading-relaxed">
          Find answers to common queries regarding admissions, transport, curriculum, and school schedules.
        </p>
      </div>

      {/* FAQ Accordion List */}
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        {faqs.map((faq) => (
          <FAQItem
            key={faq.id}
            faq={faq}
            isOpen={openId === faq.id}
            onToggle={() => handleToggle(faq.id)}
          />
        ))}
      </div>

    </div>
  );
}

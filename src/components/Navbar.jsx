import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import logo from '../assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hasShadow, setHasShadow] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Navigation Links mapped to section IDs
  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Toppers', id: 'toppers' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Facilities', id: 'facilities' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Contact', id: 'contact' },
    { name: 'Query', id: 'query' },
  ];

  // Scroll visibility and shadow control
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setHasShadow(true);
      } else {
        setHasShadow(false);
      }

      if (window.scrollY > 120) {
        if (window.scrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Intersection Observer for scroll spy highlighting
  useEffect(() => {
    const sectionIds = navLinks.map(link => link.id);
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px', // Sweet spot in the middle of the viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth scroll handler with offset for sticky navbar
  const scrollToSection = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -90 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`sticky top-0 left-0 right-0 z-50 bg-white py-3 px-6 md:px-12 flex items-center justify-between transition-shadow duration-300 ${
          hasShadow ? 'shadow-md' : 'border-b border-gray-100'
        }`}
      >
        {/* Brand / Logo Area */}
        <div onClick={() => scrollToSection('home')} className="flex items-center gap-3 select-none cursor-pointer">
          <img src={logo} alt="Jyoti Vidyamandir Logo" className="h-[52px] w-auto object-contain" />
          <div className="flex flex-col">
            <span className="text-[#1A6FB5] font-display font-extrabold text-xl md:text-2xl leading-none tracking-tight">
              Jyoti Vidyamandir
            </span>
            <span className="text-gray-500 font-bengali text-xs md:text-sm font-semibold tracking-wide mt-0.5">
              জ্যোতি বিদ্যামন্দির
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`relative py-1 font-display font-semibold transition-colors duration-205 text-base cursor-pointer focus:outline-none ${
                activeSection === link.id ? 'text-[#D4A017]' : 'text-[#1A6FB5] hover:text-[#D4A017]'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeUnderline"
                  className="absolute left-0 right-0 bottom-[-4px] h-[2px] bg-[#D4A017] rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Hamburger Menu Icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-[#1A6FB5] hover:text-[#D4A017] text-2xl transition-colors focus:outline-none cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </motion.nav>

      {/* Mobile Slide-Down Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden fixed left-0 right-0 z-40 bg-[#D6EAF8] shadow-lg border-b border-[#1A6FB5]/20 overflow-hidden"
            style={{ top: '77px' }}
          >
            <div className="flex flex-col py-6 px-8 gap-4">
              {navLinks.map((link, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={link.id}
                >
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className={`block w-full text-left py-2 px-4 rounded-lg font-display font-bold text-lg transition-all cursor-pointer ${
                      activeSection === link.id
                        ? 'bg-[#1A6FB5] text-white shadow-sm'
                        : 'text-[#1A6FB5] hover:bg-[#1A6FB5]/10 hover:text-[#D4A017]'
                    }`}
                  >
                    {link.name}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

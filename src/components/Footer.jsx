import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaWhatsapp, FaCalendarAlt } from 'react-icons/fa';
import logo from '../assets/logo.png';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Top Rank Holders', id: 'toppers' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Facilities', id: 'facilities' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Contact Us', id: 'contact' },
    { name: 'Student Query', id: 'query' },
  ];

  const scrollToSection = (id) => {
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
    }
  };

  return (
    <footer className="bg-[#0D3B6E] text-white pt-12 pb-6 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-white/10 pb-10">
        
        {/* Left Column — Branding */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Jyoti Vidyamandir Logo" className="h-[52px] bg-white rounded-full p-1" />
            <div>
              <h3 className="font-display font-extrabold text-xl tracking-wide">Jyoti Vidyamandir</h3>
              <p className="font-bengali text-sm text-gray-300">জ্যোতি বিদ্যামন্দির</p>
            </div>
          </div>
          <p className="font-bengali text-[#D4A017] text-lg font-semibold italic mt-2">
            "তমসো মা জ্যোতির্গময়"
          </p>
          <div className="flex items-center gap-2 text-gray-300 text-sm mt-1">
            <FaCalendarAlt className="text-[#D4A017]" />
            <span>Established: 2016</span>
          </div>
        </div>

        {/* Center Column — Quick Links */}
        <div>
          <h3 className="font-display font-bold text-lg text-[#D4A017] mb-4 relative after:content-[''] after:block after:w-12 after:h-[2px] after:bg-[#D4A017] after:mt-2">
            Quick Links
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {quickLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-gray-300 hover:text-[#D4A017] transition-colors duration-200 text-sm py-1 flex items-center gap-1.5 cursor-pointer w-full text-left focus:outline-none"
              >
                <span className="text-xs text-[#D4A017]">▶</span> {link.name}
              </button>
            ))}
          </div>
        </div>

        {/* Right Column — Contact Details */}
        <div>
          <h3 className="font-display font-bold text-lg text-[#D4A017] mb-4 relative after:content-[''] after:block after:w-12 after:h-[2px] after:bg-[#D4A017] after:mt-2">
            Contact Details
          </h3>
          <div className="flex flex-col gap-3.5 text-gray-300 text-sm">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#D4A017] mt-1 text-base flex-shrink-0" />
              <span>Natun Boroighat, Assam 784179</span>
            </div>
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-[#D4A017] flex-shrink-0" />
              <a href="tel:09859252095" className="hover:text-white transition-colors">098592 52095</a>
            </div>
            <div className="flex items-center gap-3">
              <FaEnvelope className="text-[#D4A017] flex-shrink-0" />
              <a href="mailto:info@jyotividyamandir.edu.in" className="hover:text-white transition-colors">info@jyotividyamandir.edu.in</a>
            </div>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              <a
                href="https://www.facebook.com/jyotividyamandir"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1A6FB5]/20 flex items-center justify-center text-[#D4A017] hover:bg-[#D4A017] hover:text-[#0D3B6E] transition-all duration-300 text-xl shadow-md border border-[#D4A017]/20"
                aria-label="Facebook Profile"
              >
                <FaFacebook />
              </a>
              <a
                href="https://wa.me/919859252095"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1A6FB5]/20 flex items-center justify-center text-[#D4A017] hover:bg-[#D4A017] hover:text-[#0D3B6E] transition-all duration-300 text-xl shadow-md border border-[#D4A017]/20"
                aria-label="WhatsApp Chat"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
        
      </div>
      
      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 gap-4">
        <span>© 2025 Jyoti Vidyamandir. All Rights Reserved.</span>
        <span>Made with ❤️ for quality education in Assam.</span>
      </div>
    </footer>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { FaUserGraduate, FaChalkboardTeacher, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

// Import Section Components
import About from './About';
import Toppers from './Toppers';
import Gallery from './Gallery';
import Facilities from './Facilities';
import FAQ from './FAQ';
import Contact from './Contact';
import Query from './Query';

// Count-up Stat Item Component
function StatItem({ icon: Icon, targetValue, suffix, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const end = parseInt(targetValue, 10);
      if (start === end) return;

      const increment = Math.ceil(end / 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 1000 / 30); // 30 FPS

      return () => clearInterval(timer);
    }
  }, [isInView, targetValue]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center text-center p-6 text-white">
      <div className="text-4xl md:text-5xl text-[#D4A017] mb-3">
        <Icon />
      </div>
      <span className="font-display font-black text-3xl md:text-4xl tracking-tight">
        {count}
        {suffix}
      </span>
      <span className="text-[#D6EAF8] text-sm md:text-base font-semibold mt-1 uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  const slides = [
    {
      image: "https://picsum.photos/1400/700?random=1",
      title: "Welcome to Jyoti Vidyamandir",
      subtitle: "Shaping Futures Since 2016",
    },
    {
      image: "https://picsum.photos/1400/700?random=2",
      title: "Excellence in Education",
      subtitle: "Natun Boroighat, Assam",
    },
    {
      image: "https://picsum.photos/1400/700?random=3",
      title: "100% Board Results 2024",
      subtitle: "Our Students Lead the Way",
    },
    {
      image: "https://picsum.photos/1400/700?random=4",
      title: "Admissions Open 2025-26",
      subtitle: "Enroll Your Child Today",
    },
    {
      image: "https://picsum.photos/1400/700?random=5",
      title: "A Place to Learn, Grow & Shine",
      subtitle: "Jyoti Vidyamandir",
    },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of sticky navbar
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
    <div className="flex flex-col w-full">
      
      {/* Hero Slideshow Section */}
      <section id="home" className="relative h-[65vh] md:h-[80vh] w-full overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect={'fade'}
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="h-full"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx} className="relative w-full h-full">
              {/* Slide Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              {/* Primary Blue 60% overlay */}
              <div className="absolute inset-0 bg-[#1A6FB5]/60 backdrop-brightness-75" />
              
              {/* Centered slide content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="max-w-4xl"
                >
                  <h1 className="text-white text-3xl md:text-6xl font-black mb-4 drop-shadow-md leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-[#D6EAF8] text-lg md:text-2xl font-semibold mb-8 drop-shadow-sm font-sans">
                    {slide.subtitle}
                  </p>
                  
                  {/* CTA Buttons */}
                  <div className="flex justify-center gap-4">
                    <button 
                      onClick={() => scrollToSection('toppers')} 
                      className="bg-[#D4A017] hover:bg-[#D4A017]/90 text-[#1A1A2E] font-display font-bold py-3 px-6 md:px-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm md:text-base cursor-pointer"
                    >
                      Meet Our Toppers
                    </button>
                    <button 
                      onClick={() => scrollToSection('contact')} 
                      className="bg-transparent border-2 border-white hover:bg-white hover:text-[#1A6FB5] text-white font-display font-bold py-3 px-6 md:px-8 rounded-xl shadow-md hover:-translate-y-0.5 transition-all text-sm md:text-base cursor-pointer"
                    >
                      Contact Us
                    </button>
                  </div>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#1A6FB5] py-6 px-6 relative z-10 shadow-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatItem icon={FaUserGraduate} targetValue={500} suffix="+" label="Students" />
          <StatItem icon={FaChalkboardTeacher} targetValue={30} suffix="+" label="Teachers" />
          <StatItem icon={FaCalendarAlt} targetValue={2016} suffix="" label="Est. Year" />
          <StatItem icon={FaCheckCircle} targetValue={100} suffix="%" label="Results" />
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <About />
      </section>

      {/* Toppers Section */}
      <section id="toppers">
        <Toppers />
      </section>

      {/* Gallery Section */}
      <section id="gallery">
        <Gallery />
      </section>

      {/* Facilities Section */}
      <section id="facilities">
        <Facilities />
      </section>

      {/* FAQ Section */}
      <section id="faq">
        <FAQ />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>

      {/* Query Section */}
      <section id="query">
        <Query />
      </section>

    </div>
  );
}

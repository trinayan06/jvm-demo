import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaRegClock } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);

  // Auto-hide toast notification
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user edits field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required.';
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required.';
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setShowToast(true);
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: ''
      });
    }
  };

  return (
    <div className="py-16 px-6 md:px-12 bg-white border-b border-gray-100 relative">
      
      {/* Success Toast */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-[90] bg-green-600 text-white font-display font-bold py-3.5 px-6 rounded-2xl shadow-xl flex items-center gap-3 border border-green-500/20 animate-bounce">
          <span>We'll get back to you soon! 🎉</span>
        </div>
      )}

      {/* Section Header */}
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <span className="text-[#1A6FB5] font-display font-extrabold uppercase tracking-widest text-xs block mb-2">
          Get in Touch
        </span>
        <h2 className="text-[#1A1A2E] text-3xl md:text-4xl font-black">
          📞 Contact Us
        </h2>
        <div className="w-16 h-[3px] bg-[#1A6FB5] mx-auto mt-3 rounded" />
        <p className="text-gray-500 font-sans text-sm md:text-base mt-4 leading-relaxed">
          We're here to answer any questions you have. Visit our campus, call us, or fill out the contact form below.
        </p>
      </div>

      {/* Two Column Layout Section */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Left Column — Google Maps & Info */}
          <div className="flex flex-col gap-8 justify-between">
            
            {/* Map Box */}
            <div className="w-full h-80 lg:h-full rounded-2xl overflow-hidden shadow-md border border-gray-150 relative min-h-[300px]">
              <iframe
                title="Jyoti Vidyamandir School Map Location"
                src="https://maps.google.com/maps?q=Natun%20Boroighat%2C%20Assam%20784179&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>

            {/* Address Details card below map */}
            <div className="bg-[#D6EAF8]/50 p-6 rounded-2xl border border-[#1A6FB5]/10 flex flex-col gap-4">
              <h3 className="font-display font-black text-lg text-[#0D3B6E]">
                Direct Contacts
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-sans text-gray-700">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-[#D4A017] text-lg mt-1 flex-shrink-0" />
                  <span>Natun Boroighat, Assam 784179</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-[#D4A017] flex-shrink-0" />
                  <a href="tel:09859252095" className="hover:text-[#1A6FB5] font-semibold transition-colors">098592 52095</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-[#D4A017] flex-shrink-0" />
                  <a href="mailto:info@jyotividyamandir.edu.in" className="hover:text-[#1A6FB5] font-semibold transition-colors">info@jyotividyamandir.edu.in</a>
                </div>
                
                {/* Social media links */}
                <div className="flex items-center gap-3">
                  <a 
                    href="https://www.facebook.com/jyotividyamandir" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#1A6FB5] hover:text-[#D4A017] font-semibold transition-colors"
                  >
                    <FaFacebook className="text-lg" /> Facebook Page
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column — Validation Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-150 flex flex-col justify-center">
            <h3 className="font-display font-black text-2xl text-[#1A1A2E] mb-2">
              Send us a Message
            </h3>
            <p className="text-gray-500 font-sans text-sm mb-6">
              Fill out this form and our admissions or office support team will get in touch with you shortly.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="font-display font-bold text-sm text-[#1A1A2E]">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                  }`}
                />
                {errors.name && <span className="text-red-500 text-xs font-semibold">{errors.name}</span>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="font-display font-bold text-sm text-[#1A1A2E]">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9859252095"
                    className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                    }`}
                  />
                  {errors.phone && <span className="text-red-500 text-xs font-semibold">{errors.phone}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="font-display font-bold text-sm text-[#1A1A2E]">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@mail.com"
                    className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                    }`}
                  />
                  {errors.email && <span className="text-red-500 text-xs font-semibold">{errors.email}</span>}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="font-display font-bold text-sm text-[#1A1A2E]">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Inquiry about admissions..."
                  className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.subject ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                  }`}
                />
                {errors.subject && <span className="text-red-500 text-xs font-semibold">{errors.subject}</span>}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="font-display font-bold text-sm text-[#1A1A2E]">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your details here..."
                  className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.message ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                  }`}
                />
                {errors.message && <span className="text-red-500 text-xs font-semibold">{errors.message}</span>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="bg-[#D4A017] hover:bg-[#D4A017]/90 text-white font-display font-bold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer mt-2"
              >
                Submit Form
              </button>

            </form>
          </div>

        </div>
      </div>

      {/* School Hours section */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0D3B6E] text-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-white/5">
          <div className="flex items-center gap-4">
            <div className="text-[#D4A017] text-4xl">
              <FaRegClock />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl">School Working Hours</h3>
              <p className="text-gray-300 text-sm font-sans mt-0.5">Please plan visits or phone inquiries during these hours.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-semibold font-display">
            <span className="bg-white/10 px-4 py-2 rounded-lg border border-white/5">
              📅 Mon - Sat: 8:00 AM – 2:00 PM
            </span>
            <span className="bg-red-500/20 text-red-300 px-4 py-2 rounded-lg border border-red-500/20">
              🔴 Sunday: Closed
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}

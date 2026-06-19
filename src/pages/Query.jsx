import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaWhatsapp, FaInfoCircle } from 'react-icons/fa';
import logo from '../assets/logo.png';

export default function Query() {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    applyingClass: '10',
    phone: '',
    email: '',
    queryType: 'Admission',
    queryText: ''
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.studentName.trim()) newErrors.studentName = 'Student Name is required.';
    if (!formData.parentName.trim()) newErrors.parentName = 'Parent Name is required.';
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.queryText.trim()) newErrors.queryText = 'Query description is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmittedData({ ...formData });
      // Reset form fields
      setFormData({
        studentName: '',
        parentName: '',
        applyingClass: '10',
        phone: '',
        email: '',
        queryType: 'Admission',
        queryText: ''
      });
    }
  };

  return (
    <div className="py-16 px-6 md:px-12 bg-gray-50 border-b border-gray-100">
      
      {/* Section Header */}
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <span className="text-[#D4A017] font-display font-extrabold uppercase tracking-widest text-xs block mb-2">
          Admissions & Queries
        </span>
        <h2 className="text-[#1A1A2E] text-3xl md:text-4xl font-black">
          📝 Submit a Query
        </h2>
        <div className="w-16 h-[3px] bg-[#D4A017] mx-auto mt-3 rounded" />
        <p className="text-gray-500 font-sans text-sm md:text-base mt-4 leading-relaxed">
          Have a question about admissions, academics, or school life? Ask us directly and we'll reply right away.
        </p>
      </div>

      {/* Form Card Section */}
      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-md border-t-8 border-[#D4A017] relative overflow-hidden">
          
          {/* Logo Watermark inside form card (10% opacity) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 -z-10">
            <img src={logo} alt="" className="w-96 h-auto" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            {/* Student & Parent Name Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-display font-bold text-sm text-[#1A1A2E]">
                  Student Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  placeholder="Enter student's full name"
                  className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.studentName ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                  }`}
                />
                {errors.studentName && <span className="text-red-500 text-xs font-semibold">{errors.studentName}</span>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-display font-bold text-sm text-[#1A1A2E]">
                  Parent / Guardian Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  placeholder="Enter parent's full name"
                  className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.parentName ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                  }`}
                />
                {errors.parentName && <span className="text-red-500 text-xs font-semibold">{errors.parentName}</span>}
              </div>
            </div>

            {/* Class applying & Query type Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-display font-bold text-sm text-[#1A1A2E]">
                  Class Applying For / Studying In
                </label>
                <select
                  name="applyingClass"
                  value={formData.applyingClass}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-255 font-sans text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5] transition-all cursor-pointer"
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>Class {num}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-display font-bold text-sm text-[#1A1A2E]">
                  Query Category
                </label>
                <select
                  name="queryType"
                  value={formData.queryType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-255 font-sans text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5] transition-all cursor-pointer"
                >
                  <option value="Admission">Admission Inquiry</option>
                  <option value="Fees">Fees & Finance</option>
                  <option value="Transport">Bus & Transport</option>
                  <option value="Academic">Academic Curriculum</option>
                  <option value="Other">Other / General</option>
                </select>
              </div>
            </div>

            {/* Phone & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-display font-bold text-sm text-[#1A1A2E]">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g., 9859252095"
                  className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                  }`}
                />
                {errors.phone && <span className="text-red-500 text-xs font-semibold">{errors.phone}</span>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-display font-bold text-sm text-[#1A1A2E]">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="parent@mail.com"
                  className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                  }`}
                />
                {errors.email && <span className="text-red-500 text-xs font-semibold">{errors.email}</span>}
              </div>
            </div>

            {/* Query details textarea */}
            <div className="flex flex-col gap-1.5">
              <label className="font-display font-bold text-sm text-[#1A1A2E]">
                Your Query / Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="queryText"
                rows="5"
                value={formData.queryText}
                onChange={handleChange}
                placeholder="Explain what information you need in detail..."
                className={`w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                  errors.queryText ? 'border-red-500 focus:ring-red-200' : 'border-gray-250 focus:ring-[#1A6FB5]/20 focus:border-[#1A6FB5]'
                }`}
              />
              {errors.queryText && <span className="text-red-500 text-xs font-semibold">{errors.queryText}</span>}
            </div>

            <button
              type="submit"
              className="bg-[#D4A017] hover:bg-[#D4A017]/90 text-white font-display font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer mt-2"
            >
              Submit Query
            </button>

          </form>
        </div>
      </div>

      {/* Success message card displayed below form upon submission */}
      {submittedData && (
        <div className="max-w-3xl mx-auto animate-fade-in mt-6">
          <div className="bg-white border border-emerald-500/20 p-8 rounded-2xl shadow-lg flex flex-col gap-6 relative">
            <div className="flex items-center gap-3.5 text-emerald-600">
              <FaInfoCircle className="text-3xl" />
              <div>
                <h3 className="font-display font-black text-xl text-[#1A1A2E]">Query Registered Successfully!</h3>
                <p className="text-gray-500 font-sans text-sm mt-0.5">We have received your request and will contact you within 24 hours.</p>
              </div>
            </div>

            {/* Submitted Summary */}
            <div className="bg-[#D6EAF8]/35 p-5 rounded-xl border border-[#1A6FB5]/10 text-sm font-sans text-gray-700 flex flex-col gap-2">
              <div><strong className="text-[#0D3B6E]">Student Name:</strong> {submittedData.studentName}</div>
              <div><strong className="text-[#0D3B6E]">Class:</strong> Class {submittedData.applyingClass}</div>
              <div><strong className="text-[#0D3B6E]">Category:</strong> {submittedData.queryType} Inquiry</div>
              <div><strong className="text-[#0D3B6E]">Contact Phone:</strong> {submittedData.phone}</div>
            </div>

            {/* Administrative contact details */}
            <div className="border-t border-gray-150 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-semibold font-display text-[#1A6FB5]">
              <div className="flex items-center gap-2">
                <FaPhoneAlt className="text-[#D4A017]" />
                <span>Call Us: 098592 52095</span>
              </div>
              <div className="flex items-center gap-2">
                <FaWhatsapp className="text-[#D4A017]" />
                <span>WhatsApp: 098592 52095</span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-[#D4A017]" />
                <span>info@jyotividyamandir.edu.in</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

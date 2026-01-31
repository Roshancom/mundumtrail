import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface InquiryPageProps {
  lang: Language;
}

const InquiryPage: React.FC<InquiryPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    type: 'trek',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim())
      newErrors.fullName = isNe ? 'पूरा नाम आवश्यक छ' : 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = isNe ? 'इमेल आवश्यक छ' : 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = isNe ? 'अवैध इमेल' : 'Invalid email';
    }
    if (!formData.message.trim())
      newErrors.message = isNe ? 'सन्देश आवश्यक छ' : 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ fullName: '', email: '', type: 'trek', message: '' });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSuccess) {
    return (
      <div className="pt-32 pb-24 bg-[#0a0f0a] min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-8 animate-fade-in">
          <div className="w-24 h-24 bg-[#d97706]/10 border border-[#d97706]/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg
              className="w-12 h-12 text-[#d97706]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-4xl font-heritage text-white">
            {t.successTitle}
          </h2>
          <p className="text-stone-400 font-light leading-relaxed">
            {t.successMsg}
          </p>
          <div className="pt-8">
            <Link
              to="/"
              className="inline-block px-12 py-5 bg-[#d97706] text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all shadow-2xl"
            >
              {t.backToHome}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-[#0a0f0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Header & Contact Info */}
          <div className="space-y-12">
            <div>
              <Link
                to="/"
                className="text-[10px] text-stone-500 font-black uppercase tracking-[0.4em] mb-12 inline-block hover:text-[#d97706] transition-all group"
              >
                <span className="inline-block transition-transform group-hover:-translate-x-1 mr-2">
                  ←
                </span>
                {t.backToBaseCamp}
              </Link>
              <h1 className="text-5xl md:text-7xl font-heritage text-white mb-6 uppercase tracking-tight leading-none">
                {t.inquiryTitle}
              </h1>
              <p className="text-stone-400 font-light text-xl leading-relaxed max-w-xl">
                {t.inquirySub}
              </p>
            </div>

            <div className="space-y-8 pt-12 border-t border-white/5">
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 bg-white/5 border border-white/10 flex items-center justify-center text-[#d97706]">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-heritage uppercase tracking-widest mb-2">
                    {isNe ? 'कार्यालय' : 'Base Camp Office'}
                  </h4>
                  <p className="text-stone-500 text-sm font-light">
                    Diktel Bazaar, Khotang
                    <br />
                    Koshi Province, Nepal
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 shrink-0 bg-white/5 border border-white/10 flex items-center justify-center text-[#d97706]">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-heritage uppercase tracking-widest mb-2">
                    {isNe ? 'इमेल' : 'Direct Line'}
                  </h4>
                  <p className="text-stone-500 text-sm font-light">
                    expedition@mundumtrail.com
                    <br />
                    +977 9800000000
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-white/5 border border-white/10 p-8 md:p-12 relative overflow-hidden">
            {/* Decorative element */}
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <svg className="w-32 h-32" viewBox="0 0 100 100">
                <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="currentColor" />
              </svg>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] text-stone-500 font-black uppercase tracking-widest ml-1">
                    {t.fullName}
                  </label>
                  <input
                    required
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={
                      isNe ? 'आफ्नो नाम लेख्नुहोस्' : 'Enter your name'
                    }
                    className={`w-full bg-black/40 border px-6 py-4 text-white font-light focus:outline-none transition-colors ${errors.fullName ? 'border-red-500/50' : 'border-white/10 focus:border-[#d97706]/50'}`}
                  />
                  {errors.fullName && (
                    <p className="text-[10px] text-red-500 mt-1 uppercase tracking-widest">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-stone-500 font-black uppercase tracking-widest ml-1">
                    {t.emailAddress}
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={
                      isNe ? 'आफ्नो इमेल लेख्नुहोस्' : 'Enter your email'
                    }
                    className={`w-full bg-black/40 border px-6 py-4 text-white font-light focus:outline-none transition-colors ${errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-[#d97706]/50'}`}
                  />
                  {errors.email && (
                    <p className="text-[10px] text-red-500 mt-1 uppercase tracking-widest">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-stone-500 font-black uppercase tracking-widest ml-1">
                  {t.inquiryType}
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 px-6 py-4 text-white font-light focus:outline-none focus:border-[#d97706]/50 transition-colors appearance-none"
                >
                  <option value="trek">{t.trekBooking}</option>
                  <option value="guide">{t.guideHire}</option>
                  <option value="product">{t.productInquiry}</option>
                  <option value="general">{t.generalQuestion}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-stone-500 font-black uppercase tracking-widest ml-1">
                  {t.message}
                </label>
                <textarea
                  required
                  rows={6}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={
                    isNe
                      ? 'तपाईं हामीलाई के सोध्न चाहनुहुन्छ?'
                      : 'How can we help you on your journey?'
                  }
                  className={`w-full bg-black/40 border px-6 py-4 text-white font-light focus:outline-none transition-colors resize-none ${errors.message ? 'border-red-500/50' : 'border-white/10 focus:border-[#d97706]/50'}`}
                ></textarea>
                {errors.message && (
                  <p className="text-[10px] text-red-500 mt-1 uppercase tracking-widest">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                disabled={isSubmitting}
                className="w-full py-6 bg-[#d97706] text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-4"
              >
                {isSubmitting ? t.sending : t.sendInquiry}
                {!isSubmitting && (
                  <svg
                    className="w-4 h-4 group-hover:translate-x-2 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InquiryPage;

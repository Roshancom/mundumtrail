import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ACCOMMODATIONS, TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface StayDetailPageProps {
  lang: Language;
}

const StayDetailPage: React.FC<StayDetailPageProps> = ({ lang }) => {
  const { id } = useParams<{ id: string }>();
  const stay = ACCOMMODATIONS.find((s) => s.id === id);
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';
  const [activeImage, setActiveImage] = useState(0);

  if (!stay) {
    return (
      <div className="pt-40 pb-20 text-center text-white">
        <h2 className="text-4xl font-heritage mb-8">Residence Not Found</h2>
        <Link
          to="/stay"
          className="text-[#d97706] uppercase tracking-widest text-[10px] font-black underline"
        >
          Back to All Stays
        </Link>
      </div>
    );
  }

  const name = isNe ? stay.nameNe : stay.name;
  const description = isNe
    ? stay.detailedDescriptionNe
    : stay.detailedDescription;
  const location = isNe ? stay.locationNe : stay.location;
  const price = isNe ? stay.priceRangeNe : stay.priceRange;
  const amenities = isNe ? stay.amenitiesNe : stay.amenities;

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-[#020602] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <Link
          to="/"
          className="text-[10px] text-stone-500 font-black uppercase tracking-[0.4em] mb-12 inline-block hover:text-[#d97706] transition-all group"
        >
          <span className="inline-block transition-transform group-hover:-translate-x-1 mr-2">
            ←
          </span>
          {t.backToBaseCamp}
        </Link>
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex items-center gap-4">
          <Link
            to="/stay"
            className="text-[10px] text-stone-500 font-black uppercase tracking-[0.3em] hover:text-[#d97706] transition-colors"
          >
            {isNe ? 'सबै आश्रय' : 'ALL STAYS'}
          </Link>
          <span className="text-stone-800">/</span>
          <span className="text-[10px] text-[#d97706] font-black uppercase tracking-[0.3em]">
            {name}
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Image Gallery */}
          <div className="space-y-6">
            <div className="aspect-[16/10] overflow-hidden bg-white/5 border border-white/10 group">
              <img
                src={stay.gallery[activeImage]}
                alt={name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {stay.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square overflow-hidden border-2 transition-all ${idx === activeImage ? 'border-[#d97706]' : 'border-transparent grayscale hover:grayscale-0'}`}
                >
                  <img
                    src={img}
                    alt={`${name} detail ${idx}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Detailed Info */}
          <div className="space-y-12">
            <div>
              <span className="inline-block px-4 py-1.5 bg-[#d97706]/10 border border-[#d97706]/30 text-[#d97706] text-[10px] font-black uppercase tracking-[0.4em] mb-8">
                {(t as any)[stay.type + 's']}
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-heritage text-white mb-6 uppercase leading-tight tracking-tight">
                {name}
              </h1>
              <div className="flex items-center gap-2 mb-8 text-stone-400">
                <svg
                  className="w-4 h-4 text-[#d97706]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-xs font-black uppercase tracking-[0.2em]">
                  {location}
                </span>
              </div>
              <p className="text-stone-400 font-light text-lg leading-relaxed italic border-l-2 border-[#d97706]/30 pl-8">
                {description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 pt-8 border-t border-white/5">
              <div>
                <h4 className="text-[10px] text-stone-600 font-black uppercase tracking-widest mb-4 md:mb-6">
                  {t.amenitiesLabel}
                </h4>
                <div className="grid grid-cols-2 gap-y-4">
                  {amenities.map((a) => (
                    <div key={a} className="flex items-center gap-3">
                      <div className="w-1 h-1 bg-[#d97706] rounded-full" />
                      <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">
                        {a}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 p-8 border border-white/10 space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-[8px] text-stone-500 font-black uppercase tracking-widest block mb-2">
                      ESTIMATED {isNe ? 'लागत' : 'RATE'}
                    </span>
                    <span className="text-3xl font-heritage text-white">
                      {price}
                    </span>
                  </div>
                  <span className="text-[9px] text-[#d97706] font-black pb-2 uppercase tracking-widest">
                    {isNe ? 'रात' : 'per night'}
                  </span>
                </div>
                <Link
                  to="/inquire"
                  className="block w-full text-center py-5 bg-[#d97706] text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all shadow-2xl"
                >
                  {t.bookStay}
                </Link>
              </div>
            </div>

            {/* Logistics/Map Section (Placeholder) */}
            <div className="pt-8 space-y-4">
              <h4 className="text-[10px] text-stone-600 font-black uppercase tracking-widest">
                EXPEDITION LOGISTICS
              </h4>
              <p className="text-[11px] text-stone-500 uppercase tracking-widest leading-relaxed">
                COORDINATES: {stay.coordinates.lat}° N, {stay.coordinates.lng}°
                E • ACCESSIBLE BY{' '}
                {stay.type === 'gothstay' ? 'FOOT ONLY' : 'JEEP & FOOT'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StayDetailPage;

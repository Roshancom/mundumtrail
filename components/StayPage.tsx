import React, { useState } from 'react';
import { ACCOMMODATIONS, TRANSLATIONS } from '../constants';
import { Language, StayType } from '../types';
import { Link } from 'react-router-dom';

interface StayPageProps {
  lang: Language;
}

const StayPage: React.FC<StayPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';
  const [filter, setFilter] = useState<StayType | 'all'>('all');

  const filteredStays =
    filter === 'all'
      ? ACCOMMODATIONS
      : ACCOMMODATIONS.filter((s) => s.type === filter);

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-[#0a0f0a] min-h-screen">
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
        {/* Header */}
        <div className="mb-16 border-b border-white/5 pb-12 text-center">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-heritage text-white mb-6 uppercase tracking-tight">
            {t.staysTitle}
          </h1>
          <p className="text-stone-400 font-light text-base md:text-xl leading-relaxed max-w-3xl mx-auto italic">
            {t.staysSub}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['all', 'hotel', 'homestay', 'gothstay'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`px-8 py-3 text-[10px] font-black uppercase tracking-[0.3em] transition-all border ${
                filter === type
                  ? 'bg-[#d97706] border-[#d97706] text-white'
                  : 'bg-transparent border-white/10 text-stone-500 hover:border-[#d97706]/50'
              }`}
            >
              {type === 'all' ? (isNe ? 'सबै' : 'ALL') : (t as any)[type + 's']}
            </button>
          ))}
        </div>

        {/* Stays Grid */}
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {filteredStays.map((stay, idx) => (
            <div
              key={stay.id}
              className={`group relative ${idx % 2 !== 0 ? 'md:mt-24' : ''}`}
            >
              {/* Image Container with Floating Type Badge */}
              <Link
                to={`/stay/${stay.id}`}
                className="block relative aspect-[16/10] overflow-hidden bg-white/5 border border-white/10 group-hover:border-[#d97706]/40 transition-all duration-700"
              >
                <img
                  src={stay.image}
                  alt={isNe ? stay.nameNe : stay.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-all duration-1000"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 bg-black/60 backdrop-blur-xl text-[#d97706] text-[9px] font-black uppercase tracking-[0.3em] border border-[#d97706]/30">
                    {(t as any)[stay.type + 's']}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </Link>

              {/* Overlapping Content Box */}
              <div className="relative -mt-8 md:-mt-20 mx-4 md:ml-8 md:mr-0 bg-[#0a0f0a] border border-white/10 p-6 md:p-12 shadow-2xl group-hover:border-[#d97706]/30 transition-all duration-500">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-[1px] bg-[#d97706]" />
                    <span className="text-[10px] text-stone-500 font-black uppercase tracking-[0.3em]">
                      {isNe ? stay.locationNe : stay.location}
                    </span>
                  </div>

                  <Link to={`/stay/${stay.id}`}>
                    <h3 className="text-3xl md:text-5xl font-heritage text-white group-hover:text-[#d97706] transition-colors leading-tight uppercase tracking-tight">
                      {isNe ? stay.nameNe : stay.name}
                    </h3>
                  </Link>

                  <p className="text-stone-400 font-light text-sm leading-relaxed italic line-clamp-2">
                    "{isNe ? stay.descriptionNe : stay.description}"
                  </p>

                  <div className="pt-8 flex justify-between items-end border-t border-white/5">
                    <div>
                      <span className="text-[8px] text-stone-500 font-black uppercase tracking-widest block mb-1">
                        {t.priceFrom}
                      </span>
                      <span className="text-2xl font-heritage text-white">
                        {isNe ? stay.priceRangeNe : stay.priceRange}
                      </span>
                    </div>
                    <Link
                      to={`/stay/${stay.id}`}
                      className="text-[10px] text-[#d97706] font-black uppercase tracking-[0.4em] border-b border-[#d97706]/30 pb-2 hover:border-[#d97706] transition-all"
                    >
                      {isNe ? 'अनिवार्य हेर्नुहोस्' : 'EXPLORE'}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StayPage;

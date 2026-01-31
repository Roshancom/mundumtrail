import React, { useState } from 'react';
import { TRANSLATIONS, TRAIL_BIODIVERSITY } from '../constants';
import { Language, BiodiversityType } from '../types';
import { Link } from 'react-router-dom';

interface BiodiversityPageProps {
  lang: Language;
}

const BiodiversityPage: React.FC<BiodiversityPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';
  const [filter, setFilter] = useState<BiodiversityType | 'all'>('all');

  const filteredItems =
    filter === 'all'
      ? TRAIL_BIODIVERSITY
      : TRAIL_BIODIVERSITY.filter((item) => item.type === filter);

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-[#050805] min-h-screen text-left">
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
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-[#10b981]/10 blur-[100px] rounded-full pointer-events-none" />
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-heritage text-white mb-8 uppercase tracking-tighter leading-none">
            {t.natureTitle}
          </h1>
          <p className="text-stone-400 font-light text-base md:text-xl leading-relaxed max-w-3xl mx-auto italic">
            {t.natureSub}
          </p>
        </div>

        {/* Categories */}
        <div className="flex justify-center gap-6 md:gap-8 mb-20">
          {['all', 'fauna', 'flora'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`group flex flex-col items-center gap-4 transition-all ${filter === type ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
            >
              <span
                className={`text-[10px] font-black uppercase tracking-[0.5em] transition-colors ${filter === type ? 'text-[#10b981]' : 'text-white'}`}
              >
                {type === 'all' ? (isNe ? 'सबै' : 'ALL') : (t as any)[type]}
              </span>
              <div
                className={`h-[1px] transition-all duration-500 bg-[#10b981] ${filter === type ? 'w-20' : 'w-0 group-hover:w-10'}`}
              />
            </button>
          ))}
        </div>

        {/* Biodiversity Items - Alternating Layout */}
        <div className="space-y-40">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center group`}
            >
              {/* Image with Decorative Elements */}
              <div className="w-full lg:w-1/2 relative">
                <div
                  className={`absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-[#10b981]/20 transition-all duration-700 group-hover:scale-110 group-hover:border-[#10b981]/40 ${idx % 2 !== 0 ? 'lg:left-auto lg:-right-6 lg:border-l-0 lg:border-r-2' : ''}`}
                />
                <div className="aspect-[4/3] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5">
                  <img
                    src={item.image}
                    alt={isNe ? item.nameNe : item.name}
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                  />
                </div>
                <div
                  className={`absolute -bottom-6 md:-bottom-10 ${idx % 2 === 0 ? 'right-0' : 'left-0'} flex flex-col items-end opacity-20 group-hover:opacity-100 transition-all duration-700`}
                >
                  <span className="text-6xl md:text-[100px] font-heritage leading-none text-white select-none">
                    0{idx + 1}
                  </span>
                </div>
              </div>

              {/* Text Content */}
              <div className="w-full lg:w-1/2 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-[1px] bg-[#10b981]" />
                    <span className="text-[10px] text-[#10b981] font-black uppercase tracking-[0.5em]">
                      {isNe
                        ? item.type === 'fauna'
                          ? 'वन्यजन्तु'
                          : 'वनस्पति'
                        : item.type.toUpperCase()}
                    </span>
                  </div>
                  <h2 className="text-4xl sm:text-6xl md:text-8xl font-heritage text-white leading-none tracking-tighter">
                    {isNe ? item.nameNe : item.name}
                  </h2>
                  {item.scientificName && (
                    <em className="text-sm text-[#10b981]/60 font-medium block italic lowercase tracking-wider">
                      {item.scientificName}
                    </em>
                  )}
                </div>

                <div className="relative pl-8 border-l border-white/10 group-hover:border-[#10b981]/30 transition-colors">
                  <p className="text-stone-400 font-light text-lg md:text-xl leading-relaxed italic">
                    "{isNe ? item.descriptionNe : item.description}"
                  </p>
                </div>

                <div className="pt-8 grid grid-cols-1 gap-6">
                  <div className="bg-white/5 border border-white/5 p-6 backdrop-blur-sm group-hover:border-[#10b981]/20 transition-all">
                    <span className="text-[10px] text-stone-600 font-black uppercase tracking-widest block mb-2">
                      {t.habitatLabel}
                    </span>
                    <p className="text-[11px] text-stone-300 font-black uppercase tracking-[0.2em] leading-relaxed">
                      {isNe ? item.habitatNe : item.habitat}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Conservation Footer */}
        <div className="mt-32 p-12 bg-white/5 border border-white/10 text-center max-w-4xl mx-auto backdrop-blur-sm">
          <h3 className="text-2xl font-heritage text-white mb-4 uppercase tracking-widest">
            Preserving the Sacred Ridge
          </h3>
          <p className="text-stone-400 text-sm font-light leading-relaxed mb-8 italic">
            "The Mundum Trail is not just a path for humans, but a sanctuary for
            species found nowhere else on Earth. By walking these ridges, you
            become a guardian of this fragile ecosystem."
          </p>
          <Link
            to="/inquire"
            className="inline-block px-10 py-5 bg-[#10b981] text-white text-[10px] font-black uppercase tracking-[0.5em] hover:bg-white hover:text-black transition-all"
          >
            SUPPORT CONSERVATION
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BiodiversityPage;

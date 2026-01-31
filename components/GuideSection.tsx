import React from 'react';
import { GUIDES, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface GuideSectionProps {
  lang: Language;
}

const GuideSection: React.FC<GuideSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <section
      id="guides"
      className="py-24 bg-[#020602] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-[#d97706] rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[5%] w-64 h-64 bg-[#d97706] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heritage text-white mb-4 uppercase tracking-[0.2em]">
            {t.meetOurGuides}
          </h2>
          <p className="text-stone-400 text-sm md:text-base max-w-2xl mx-auto font-light tracking-wide">
            {t.guidesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="group relative bg-stone-900/20 border border-stone-800/50 rounded-sm overflow-hidden hover:border-[#d97706]/50 transition-all duration-500"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Guide Image */}
                <div className="sm:w-1/3 relative h-64 sm:h-auto overflow-hidden">
                  <img
                    src={guide.image}
                    alt={isNe ? guide.nameNe : guide.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020602] via-transparent to-transparent opacity-60" />
                </div>

                {/* Guide Details */}
                <div className="p-6 sm:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-heritage text-white tracking-wider">
                        {isNe ? guide.nameNe : guide.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <span className="text-[#d97706] text-xs font-bold">
                          {guide.rating}
                        </span>
                        <svg
                          className="w-3 h-3 text-[#d97706] fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-[10px] text-stone-500 font-black uppercase tracking-widest border border-stone-800 px-2 py-1">
                        {guide.experience} {t.expYears}
                      </span>
                      <span className="text-[10px] text-[#d97706] font-black uppercase tracking-widest border border-[#d97706]/30 px-2 py-1">
                        {isNe ? guide.specialtyNe : guide.specialty}
                      </span>
                    </div>

                    <p className="text-stone-400 text-xs leading-relaxed mb-4 font-light">
                      {isNe ? guide.bioNe : guide.bio}
                    </p>

                    <div className="flex flex-wrap gap-3 mb-6">
                      {(isNe ? guide.languagesNe : guide.languages).map(
                        (lang) => (
                          <span
                            key={lang}
                            className="text-[9px] text-stone-600 font-bold uppercase tracking-wider flex items-center gap-1"
                          >
                            <div className="w-1 h-1 bg-stone-700 rounded-full" />
                            {lang}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <Link
                    to="/guides"
                    className="w-full py-3 border border-[#d97706]/30 text-[#d97706] text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#d97706] hover:text-white transition-all duration-300 text-center"
                  >
                    {isNe ? 'गाइड विवरण' : 'VIEW DETAILS'}
                  </Link>
                  <Link
                    to="/inquire"
                    className="w-full mt-2 py-3 bg-[#d97706]/10 text-[#d97706] text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#d97706] hover:text-white transition-all duration-300 text-center"
                  >
                    {t.bookGuide}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuideSection;

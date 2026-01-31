import React from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface HeroProps {
  lang: Language;
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <div className="relative min-h-screen h-[110vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(2, 6, 2, 0.5), rgba(2, 6, 2, 0.98)), url('/images/hero_summit.jpg')`,
        }}
      />

      {/* Swaying Prayer Flags */}
      <div className="absolute top-24 left-1/4 z-10 hidden lg:block sway opacity-40">
        <div className="flex gap-1">
          {['#3b82f6', '#ffffff', '#ef4444', '#22c55e', '#eab308'].map(
            (c, i) => (
              <div
                key={i}
                className="w-8 h-10"
                style={{
                  backgroundColor: c,
                  clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
                }}
              />
            )
          )}
        </div>
      </div>

      <div className="relative z-20 text-center px-6 max-w-5xl md:mt-[-5vh]">
        <span className="text-[#d97706] font-semibold tracking-[0.3em] md:tracking-[0.5em] uppercase mb-6 block animate-fade-in text-xs md:text-sm drop-shadow-lg">
          {t.heroTag}
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-9xl font-heritage text-white mb-8 drop-shadow-2xl leading-tight">
          {t.heroTitle}
        </h1>
        <p className="text-lg sm:text-2xl md:text-3xl text-emerald-100/80 mb-12 font-light leading-relaxed max-w-3xl mx-auto italic">
          {t.heroSub}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            onClick={() => {
              const journey = document.getElementById('journey');
              journey?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto group px-8 md:px-10 py-5 bg-[#d97706]/10 border border-[#d97706]/40 hover:bg-[#d97706] text-white font-black rounded-sm transition-all transform hover:-translate-y-1 shadow-2xl tracking-[0.2em] text-[10px] md:text-xs flex items-center justify-center gap-3"
          >
            {isNe ? 'मुन्धुम ट्रेल अन्वेषण गर्नुहोस्' : 'EXPLORE MUNDUM TRAIL'}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 group-hover:translate-y-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Floating Mist Element */}
      <div className="absolute bottom-0 left-0 w-full h-48 md:h-64 bg-gradient-to-t from-[#020602] to-transparent z-10"></div>
    </div>
  );
};

export default Hero;

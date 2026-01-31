import React, { useState } from 'react';
import { MOUNTAIN_PEAKS, TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface MountainShowcaseProps {
  lang?: Language;
}

const MountainShowcase: React.FC<MountainShowcaseProps> = ({ lang = 'en' }) => {
  const [activePeak, setActivePeak] = useState<number | null>(null);
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <section id="mountains" className="py-40 bg-black relative overflow-hidden">
      {/* Cinematic Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#d97706]/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-32">
          <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
            {isNe ? 'महान संरक्षकहरू' : 'The Great Guardians'}
          </span>
          <h2 className="text-6xl md:text-8xl font-heritage text-white mb-8">
            {isNe ? 'हिमालयन परिदृश्य' : 'Himalayan Panorama'}
          </h2>
          <p className="text-stone-500 font-light max-w-2xl mx-auto leading-relaxed text-lg italic">
            {isNe
              ? '"मुन्धुम ट्रेलबाट देखिने यी हिमालहरू केवल पत्थर र हिउँ होइनन्; तिनीहरू पुर्खाहरूको भौतिक उपस्थिति हुन्।"'
              : '"From the Mundum Trail, the high Himalayas are not merely stone and ice; they are the physical manifestation of the ancestors looking back at us."'}
          </p>
        </div>

        {/* Interactive Panorama Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Main Visual Carousel/Display */}
          <div className="lg:col-span-8 relative aspect-[16/9] bg-stone-900 border border-stone-800 overflow-hidden rounded-sm group">
            {MOUNTAIN_PEAKS.map((peak, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${activePeak === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
              >
                <img
                  src={peak.image}
                  alt={isNe ? peak.nameNe : peak.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>

                {/* Floating Info Labels on Image */}
                <div className="absolute bottom-12 left-12">
                  <p className="text-[#d97706] text-[10px] font-black uppercase tracking-[0.4em] mb-2">
                    {isNe ? 'शिखर पहिचान' : 'Peak Identification'}
                  </p>
                  <h3 className="text-4xl md:text-6xl font-heritage text-white">
                    {isNe ? peak.nameNe : peak.name}
                  </h3>
                </div>
                <div className="absolute top-12 right-12 text-right">
                  <p className="text-white font-heritage text-2xl">
                    {peak.elevation}m
                  </p>
                  <p className="text-stone-400 text-[10px] font-black uppercase tracking-widest">
                    {isNe ? 'उचाइ' : 'Elevation'}
                  </p>
                </div>
              </div>
            ))}

            {/* Default State / Empty State Prompt */}
            {activePeak === null && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-950 p-12 text-center">
                <div className="w-24 h-[1px] bg-stone-800 mb-8"></div>
                <span className="text-[#d97706] text-[10px] font-black uppercase tracking-[0.6em] mb-6 animate-pulse">
                  {isNe ? 'शिखर अन्वेषण गर्नुहोस्' : 'Explore the Peaks'}
                </span>
                <p className="text-stone-500 font-light max-w-sm italic">
                  {isNe
                    ? 'क्षेत्रका महान संरक्षकहरू हेर्न दायाँ तर्फको सूचीबाट छान्नुहोस्।'
                    : 'Select from the gallery to focus on the great guardians of the range.'}
                </p>
                <div className="w-24 h-[1px] bg-stone-800 mt-8"></div>
              </div>
            )}
          </div>

          {/* Sidebar Peak Selection */}
          <div className="lg:col-span-4 space-y-4">
            {MOUNTAIN_PEAKS.map((peak, idx) => (
              <button
                key={idx}
                onMouseEnter={() => setActivePeak(idx)}
                className={`w-full text-left p-6 border transition-all duration-500 rounded-sm group ${activePeak === idx ? 'bg-[#d97706]/10 border-[#d97706] translate-x-4' : 'bg-stone-900/20 border-stone-800 hover:border-stone-700'}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p
                      className={`text-[9px] font-black uppercase tracking-widest mb-1 ${activePeak === idx ? 'text-[#d97706]' : 'text-stone-600'}`}
                    >
                      0{idx + 1}
                    </p>
                    <h4
                      className={`text-xl font-heritage transition-colors ${activePeak === idx ? 'text-white' : 'text-stone-400 group-hover:text-stone-300'}`}
                    >
                      {isNe ? peak.nameNe : peak.name}
                    </h4>
                  </div>
                  <span
                    className={`text-[10px] font-mono transition-colors ${activePeak === idx ? 'text-[#b45309]' : 'text-stone-700'}`}
                  >
                    {peak.elevation}m
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Modal/Info Section for Active Peak */}
        {activePeak !== null && (
          <div className="mt-24 p-12 md:p-20 bg-stone-900/10 border border-stone-800 rounded-sm animate-fade-in-up">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div>
                <span className="text-[#d97706] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block">
                  {isNe ? 'पर्वत विवरण' : 'Mountain Profile'}
                </span>
                <h3 className="text-4xl md:text-5xl font-heritage text-white mb-8">
                  {isNe
                    ? MOUNTAIN_PEAKS[activePeak].nameNe
                    : MOUNTAIN_PEAKS[activePeak].name}
                </h3>
                <p className="text-stone-400 font-light leading-relaxed text-lg mb-10">
                  {isNe
                    ? MOUNTAIN_PEAKS[activePeak].descriptionNe
                    : MOUNTAIN_PEAKS[activePeak].description}
                </p>
                <div className="flex flex-wrap gap-12">
                  <div>
                    <p className="text-stone-600 text-[10px] font-black uppercase tracking-widest mb-2">
                      {isNe ? 'अवलोकन विन्दु' : 'Viewpoint'}
                    </p>
                    <p className="text-white font-heritage text-xl">
                      {isNe
                        ? MOUNTAIN_PEAKS[activePeak].viewpointNe
                        : MOUNTAIN_PEAKS[activePeak].viewpoint}
                    </p>
                  </div>
                  <div>
                    <p className="text-stone-600 text-[10px] font-black uppercase tracking-widest mb-2">
                      {isNe ? 'उत्तम समय' : 'Best Atmosphere'}
                    </p>
                    <p className="text-white font-heritage text-xl">
                      {isNe
                        ? MOUNTAIN_PEAKS[activePeak].bestTimeNe
                        : MOUNTAIN_PEAKS[activePeak].bestTime}
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-8">
                <div className="p-8 border border-stone-800 bg-black/40">
                  <h5 className="text-[#d97706] text-[10px] font-black uppercase tracking-widest mb-4">
                    {isNe ? 'क्षेत्रीय महत्व' : 'Regional Context'}
                  </h5>
                  <p className="text-stone-500 font-light text-sm italic leading-relaxed">
                    {isNe
                      ? "यो शिखर मुन्धुम ट्रेलको मुख्य 'देखिने' साथी हो। यसको आकार र उचाईले यात्रुहरूलाई पदयात्राभरि भौगोलिक र आध्यात्मिक दिशा प्रदान गर्दछ।"
                      : 'This peak is a constant visual anchor on the Mundum Trail. Its orientation and height provide both geographical and spiritual navigation for travelers across the ridge.'}
                  </p>
                </div>
                <button
                  onClick={() => setActivePeak(null)}
                  className="text-stone-600 hover:text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-4 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  {isNe ? 'दृश्यमा फर्कनुहोस्' : 'Return to Landscape'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MountainShowcase;

import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LOCAL_PRODUCTS, LOCAL_BUSINESSES, TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface LocalEconomyProps {
  lang?: Language;
}

const LocalEconomy: React.FC<LocalEconomyProps> = ({ lang = 'en' }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <section
      id="economy"
      className="py-32 bg-[#020602] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
              {t.mountainProsperity}
            </span>
            <h2 className="text-5xl md:text-7xl font-heritage text-white mb-6">
              {t.sustainingRidge}
            </h2>
            <p className="text-stone-500 font-light leading-relaxed">
              {isNe
                ? 'मुन्धुम ट्रेलको प्रत्येक खरिदले उच्च-उचाइको सम्पदालाई समर्थन गर्दछ। जैविक उत्पादनदेखि परम्परागत शिल्पसम्म, यी उत्पादनहरू किरात समुदायका आधार हुन्।'
                : 'Every purchase on the Mundum Trail supports a lineage of high-altitude heritage. From organic harvests to traditional crafts, these products are the lifelines of the Kirat community.'}
            </p>
          </div>
          <div className="hidden lg:block h-[1px] flex-1 bg-stone-900 mx-12 mb-4"></div>
          <div className="flex gap-4">
            <div className="text-right">
              <p className="text-white font-heritage text-2xl">100%</p>
              <p className="text-[9px] text-stone-500 uppercase tracking-widest font-black">
                {isNe ? 'सामुदायिक नेतृत्व' : 'Community Led'}
              </p>
            </div>
          </div>
        </div>

        {/* Traditional Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {LOCAL_PRODUCTS.map((product, i) => (
            <div
              key={i}
              className="group bg-stone-900/20 border border-stone-800 rounded-sm overflow-hidden flex flex-col transition-all hover:border-[#d97706]/40 h-full"
            >
              <div className="aspect-[4/3] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 border-b border-stone-800">
                <img
                  src={product.image}
                  alt={isNe ? product.nameNe : product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-[#d97706] text-[9px] font-black uppercase tracking-[0.3em] mb-2">
                  {isNe ? product.categoryNe : product.category}
                </span>
                <h3 className="text-lg font-heritage text-white mb-3 line-clamp-1">
                  {isNe ? product.nameNe : product.name}
                </h3>
                <p className="text-stone-500 text-xs font-light leading-relaxed mb-6 line-clamp-4 flex-1 italic">
                  "{isNe ? product.descriptionNe : product.description}"
                </p>
                <Link
                  to="/products"
                  className="text-[9px] font-black uppercase tracking-widest text-stone-400 group-hover:text-[#d97706] transition-colors flex items-center gap-2 mt-auto"
                >
                  {t.learnMore}
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Local Services / Businesses */}
        <div className="bg-stone-900/10 border border-stone-800 p-8 md:p-16 relative rounded-sm overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#d97706]/20"></div>

          <div className="grid lg:grid-cols-12 gap-12 md:gap-16 items-start">
            <div className="lg:col-span-5">
              <h3 className="text-3xl md:text-4xl font-heritage text-white mb-6">
                {isNe ? 'इमानदारीका साथ यात्रा' : 'Travel with Integrity'}
              </h3>
              <p className="text-stone-400 font-light leading-relaxed mb-10 text-sm md:text-base">
                {isNe
                  ? 'मुन्धुम ट्रेल स्वतन्त्र स्थानीय व्यवसायहरूद्वारा टिकेको छ। स्थानीय गाइडहरू र परिवारद्वारा संचालित होमस्टेहरू छनौट गर्नाले तपाईंको यात्राले पवित्र पहाडहरूमा सकारात्मक प्रभाव छोड्ने कुरा सुनिश्चित गर्दछ।'
                  : 'The Mundum Trail is sustained by independent local businesses. Choosing local guides and family-run homestays ensures that your journey leaves a positive footprint in the sacred hills.'}
              </p>
              <div className="space-y-4 mb-8">
                {(isNe
                  ? [
                      'स्थानीय भरियाहरूका लागि उचित ज्याला',
                      'पहाडी किसानहरूको लागि सीधा आम्दानी',
                      'परम्परागत हस्तकलाको संरक्षण',
                    ]
                  : [
                      'Fair wages for indigenous porters',
                      'Direct income for mountain farmers',
                      'Preservation of traditional masonry & crafts',
                    ]
                ).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#d97706]"></div>
                    <span className="text-stone-300 text-xs md:text-sm font-light">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={() =>
                  document
                    .getElementById('introduction')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-6 py-3 border border-stone-800 text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 hover:border-[#d97706] hover:text-[#d97706] transition-all"
              >
                {isNe ? 'हाम्रो मान्यता' : 'OUR ETHOS'}
              </button>
            </div>

            <div className="lg:col-span-7 grid gap-6">
              {LOCAL_BUSINESSES.map((biz, i) => (
                <div
                  key={i}
                  className="p-6 md:p-8 border border-stone-800 bg-stone-950/40 hover:bg-[#d97706]/5 transition-all group rounded-sm"
                >
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <h4 className="text-xl md:text-2xl font-heritage text-white tracking-wide leading-tight">
                      {isNe ? biz.typeNe : biz.type}
                    </h4>
                    <svg
                      className="w-5 h-5 text-[#d97706] shrink-0 opacity-40 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <p className="text-stone-500 text-xs md:text-sm font-light mb-6 line-clamp-2">
                    {isNe ? biz.descNe : biz.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(isNe ? biz.perksNe : biz.perks).map((perk, j) => (
                      <span
                        key={j}
                        className="text-[7px] md:text-[8px] font-black uppercase tracking-widest px-2 py-1 bg-stone-900 text-stone-400 border border-stone-800"
                      >
                        {perk}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Support CTA */}
        <div className="mt-20 text-center">
          <Link
            to="/products"
            className="inline-block px-12 py-6 bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] hover:bg-[#d97706] hover:text-white transition-all shadow-2xl"
          >
            {isNe
              ? 'सबै उत्पादनहरू हेर्नुहोस्'
              : 'VIEW SUSTAINING THE RIDGE ALL PRODUCTS'}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LocalEconomy;

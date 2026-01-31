import React from 'react';
import { PERMIT_INFO, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface PermitsPageProps {
  lang: Language;
}

const PermitsPage: React.FC<PermitsPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <div className="pt-32 pb-24 bg-[#0a0f0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-16 px-4">
          <Link
            to="/"
            className="text-[10px] text-stone-500 font-black uppercase tracking-[0.4em] mb-12 inline-block hover:text-[#d97706] transition-all group"
          >
            <span className="inline-block transition-transform group-hover:-translate-x-1 mr-2">
              ←
            </span>
            {t.backToBaseCamp}
          </Link>
          <h1 className="text-5xl md:text-7xl font-heritage text-white mb-6 tracking-tight uppercase leading-none">
            {t.permitsTitle}
          </h1>
          <p className="text-stone-400 font-light text-xl leading-relaxed">
            {t.permitsSub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 px-4">
          {/* Permit List */}
          <div className="lg:col-span-2 space-y-8">
            {PERMIT_INFO.map((permit, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 p-8 md:p-12 hover:border-[#d97706]/30 transition-all duration-500 group"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                  <div>
                    <h2 className="text-3xl font-heritage text-white mb-4 tracking-wide group-hover:text-[#d97706] transition-colors">
                      {isNe ? permit.titleNe : permit.title}
                    </h2>
                    <p className="text-stone-400 font-light leading-relaxed max-w-xl">
                      {isNe ? permit.descriptionNe : permit.description}
                    </p>
                  </div>
                  <div className="bg-[#d97706]/10 px-6 py-4 border border-[#d97706]/20 text-center rounded-sm">
                    <span className="block text-[10px] text-stone-500 font-black uppercase tracking-widest mb-1">
                      {isNe ? 'लागत' : 'COST'}
                    </span>
                    <span className="text-xl font-heritage text-[#d97706]">
                      {isNe ? permit.costNe : permit.cost}
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-8">
                  <h3 className="text-[10px] text-white font-black uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#d97706] rounded-full" />
                    {t.requiredDocs}
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(isNe ? permit.docsNe : permit.docs).map((doc, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-stone-500 text-sm font-light"
                      >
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
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* How to Apply Sidebar */}
          <div className="space-y-8">
            <div className="bg-[#d97706] p-10 text-white relative overflow-hidden">
              {/* Decorative Pattern */}
              <div className="absolute top-0 right-0 opacity-10 translate-x-1/2 -translate-y-1/2">
                <svg
                  className="w-64 h-64"
                  fill="currentColor"
                  viewBox="0 0 100 100"
                >
                  <path d="M50 0 L100 50 L50 100 L0 50 Z" />
                </svg>
              </div>

              <h3 className="text-2xl font-heritage mb-8 tracking-wide relative z-10">
                {t.howToApply}
              </h3>
              <div className="space-y-6 relative z-10">
                {t.applicationSteps.map((step: string, idx: number) => (
                  <div key={idx} className="flex gap-4">
                    <span className="text-lg font-heritage opacity-40">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <p className="text-sm font-light leading-snug">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-10 flex flex-col items-center text-center">
              <svg
                className="w-12 h-12 text-stone-700 mb-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h4 className="text-white font-heritage uppercase tracking-widest mb-4">
                {isNe ? 'मद्दत चाहिन्छ?' : 'Need Assistance?'}
              </h4>
              <p className="text-stone-500 text-xs font-light mb-8">
                {isNe
                  ? 'हाम्रो सम्पर्क टोली तपाईंलाई अनुमति प्रक्रियामा मद्दत गर्न तयार छ।'
                  : 'Our support team is ready to help you with the permit process and logistics.'}
              </p>
              <Link
                to="/inquire"
                className="w-full py-4 border border-[#d97706]/30 text-[#d97706] text-[10px] font-black uppercase tracking-[0.4em] hover:bg-[#d97706] hover:text-white transition-all"
              >
                {isNe ? 'हामीलाई सोध्नुहोस्' : 'CONTACT SUPPORT'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PermitsPage;

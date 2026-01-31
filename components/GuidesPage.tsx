import React from 'react';
import { GUIDES, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface GuidesPageProps {
  lang: Language;
}

const GuidesPage: React.FC<GuidesPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <div className="pt-32 pb-24 bg-[#020602] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="mb-16 border-b border-stone-900 pb-12">
          <Link
            to="/"
            className="text-[10px] text-stone-500 font-black uppercase tracking-[0.4em] mb-12 inline-block hover:text-[#d97706] transition-all group"
          >
            <span className="inline-block transition-transform group-hover:-translate-x-1 mr-2">
              ←
            </span>
            {t.backToBaseCamp}
          </Link>
          <h1 className="text-4xl md:text-6xl font-heritage text-white mb-6 tracking-wider uppercase">
            {isNe ? 'हाम्रा मार्गदर्शकहरू' : 'Our Guides'}
          </h1>
          <p className="text-stone-400 text-lg max-w-3xl font-light leading-relaxed">
            {isNe
              ? 'मुन्धुम ट्रेलका अनुभवी र प्रमाणित मार्गदर्शकहरू जसले तपाईंलाई यस प्राचीन पदयात्राको सांस्कृतिक र प्राकृतिक सौन्दर्यको गहिराइमा लैजानेछन्।'
              : 'Meet the heartbeat of the Mundum Trail—our expert, certified guides who bridge the gap between ancient legends and the wild Himalayan ridges.'}
          </p>
        </div>

        {/* Detailed Guides List */}
        <div className="space-y-24">
          {GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center group"
            >
              {/* Visual Side */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <img
                  src={guide.image}
                  alt={isNe ? guide.nameNe : guide.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020602] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8">
                  <div className="text-[10px] text-[#d97706] font-black uppercase tracking-[0.4em] mb-2">
                    {isNe ? 'प्रमाणित मार्गदर्शक' : 'CERTIFIED GUIDE'}
                  </div>
                  <h2 className="text-4xl font-heritage text-white tracking-widest uppercase">
                    {isNe ? guide.nameNe : guide.name}
                  </h2>
                </div>
              </div>

              {/* Info Side */}
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-6 border-b border-stone-900 pb-8">
                  <div>
                    <div className="text-[10px] text-stone-600 font-black uppercase tracking-[0.2em] mb-2">
                      {isNe ? 'अनुभव' : 'EXPERIENCE'}
                    </div>
                    <div className="text-xl text-white font-heritage tracking-wide">
                      {guide.experience} {t.expYears}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-stone-600 font-black uppercase tracking-[0.2em] mb-2">
                      {isNe ? 'विशेषज्ञता' : 'SPECIALTY'}
                    </div>
                    <div className="text-xl text-[#d97706] font-heritage tracking-wide">
                      {isNe ? guide.specialtyNe : guide.specialty}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-stone-600 font-black uppercase tracking-[0.2em] mb-4">
                    {isNe ? 'बायोग्राफी' : 'BIOGRAPHY'}
                  </div>
                  <p className="text-stone-400 font-light leading-relaxed text-lg">
                    {isNe ? guide.bioNe : guide.bio}
                    <br />
                    <br />
                    {isNe
                      ? 'उनीसँग यस क्षेत्रको वनस्पति, जीवजन्तु र किरात संस्कृतिको गहिरो ज्ञान छ। उनले सयौं पदयात्रीहरूलाई सफलतापूर्वक सिलिचुङ शिखर र हंशपोखरीको यात्रा गराएका छन्।'
                      : 'Deeply rooted in the Kirat traditions, they bring more than just navigation to your trek. Expert in local flora, high-alpine safety, and the oral histories passed down through generations.'}
                  </p>
                </div>

                <div>
                  <div className="text-[10px] text-stone-600 font-black uppercase tracking-[0.2em] mb-4">
                    {isNe ? 'भाषाहरू' : 'LANGUAGES'}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {(isNe ? guide.languagesNe : guide.languages).map(
                      (lang) => (
                        <span
                          key={lang}
                          className="px-4 py-2 bg-stone-900 border border-stone-800 text-stone-400 text-xs font-bold uppercase tracking-widest"
                        >
                          {lang}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/inquire"
                    className="flex-1 bg-[#d97706] hover:bg-[#b45309] text-white text-center py-5 text-[10px] font-black uppercase tracking-[0.4em] transition-all"
                  >
                    {isNe ? 'बुकिङ सोधपुछ' : 'BOOKING INQUIRY'}
                  </Link>
                  <button className="flex-1 border border-stone-800 hover:border-stone-600 text-stone-400 text-center py-5 text-[10px] font-black uppercase tracking-[0.4em] transition-all">
                    {isNe ? 'प्रशंसापत्र' : 'TESTIMONIALS'} ({guide.reviews})
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="mt-32 p-12 bg-stone-950 border border-stone-900 text-center">
          <h3 className="text-2xl font-heritage text-white mb-6 uppercase tracking-widest">
            {isNe ? 'किन मुन्धुम गाइडहरू?' : 'Why Mundum Guides?'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: isNe ? 'स्थानीय ज्ञान' : 'Local Roots',
                desc: isNe
                  ? 'प्रत्येक गाइड यसै क्षेत्रमा जन्मेका र हुर्किएका हुन्।'
                  : 'Every guide is born and raised in these ridges.',
              },
              {
                title: isNe ? 'सुरक्षा पहिलो' : 'Safety First',
                desc: isNe
                  ? 'उच्च उचाइ सुरक्षा र उद्धारमा विशेष तालिमप्राप्त।'
                  : 'Trained in high-altitude medicine and rescue.',
              },
              {
                title: isNe ? 'सांस्कृतिक संरक्षण' : 'Cultural Wisdom',
                desc: isNe
                  ? 'किरात इतिहास र मुन्धुम संस्कृतिका संरक्षकहरू।'
                  : 'Guardians of the oral history and Kirat Mundum.',
              },
            ].map((feature) => (
              <div key={feature.title}>
                <div className="text-[#d97706] font-black text-sm uppercase mb-2 tracking-widest">
                  {feature.title}
                </div>
                <p className="text-stone-500 text-xs font-light tracking-wide">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidesPage;

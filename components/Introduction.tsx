import React, { useEffect, useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface IntroductionProps {
  lang?: Language;
}

const Introduction: React.FC<IntroductionProps> = ({ lang = 'en' }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <section
      id="introduction"
      className="py-32 bg-[#020602] relative overflow-hidden"
    >
      {/* Background visual element */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 800 800">
          <circle
            cx="400"
            cy="400"
            r="300"
            stroke="#d97706"
            strokeWidth="1"
            fill="none"
          />
          <circle
            cx="400"
            cy="400"
            r="250"
            stroke="#d97706"
            strokeWidth="0.5"
            fill="none"
          />
          <path
            d="M400 100V700M100 400H700"
            stroke="#d97706"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: The "Why" and Heading */}
          <div className="lg:col-span-5 sticky top-32">
            <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
              {isNe ? 'किरातको सार' : 'The Essence of Kirat'}
            </span>
            <h2 className="text-5xl md:text-7xl font-heritage text-white mb-8 leading-tight">
              {isNe ? (
                <>
                  जीवित <br />
                  <span className="text-[#d97706]">शास्त्र</span>
                </>
              ) : (
                <>
                  The Living <br />
                  <span className="text-[#d97706]">Scripture</span>
                </>
              )}
            </h2>
            <p className="text-xl text-stone-400 font-light leading-relaxed mb-10 italic">
              {isNe
                ? '"मुन्धुम ट्रेल केवल पहाडहरूको मार्ग मात्र होइन; यो एक मौखिक शास्त्रको माध्यमबाट भौतिक यात्रा हो जुन हजारौं वर्षदेखि बाँचेको छ।"'
                : '"The Mundum Trail is not merely a path through the mountains; it is a physical journey through an oral scripture that has survived for millennia."'}
            </p>
            <div className="h-1 w-24 bg-[#d97706] mb-12"></div>

            <button
              onClick={() =>
                document
                  .getElementById('storytelling')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-8 py-4 border border-stone-800 text-[10px] font-black uppercase tracking-[0.3em] text-stone-300 hover:border-[#d97706] hover:text-[#d97706] transition-all"
            >
              {isNe ? 'हाम्रो संस्कृति जान्नुहोस्' : 'LEARN OUR CULTURE'}
            </button>
          </div>

          {/* Right Column: Detailed Content Blocks */}
          <div className="lg:col-span-7 space-y-20">
            {/* Meaning of Mundum */}
            <div className="group">
              <div className="flex items-center gap-6 mb-6">
                <svg
                  className="w-8 h-8 text-[#d97706]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                <h3 className="text-2xl font-heritage text-white uppercase tracking-widest border-b border-stone-800 pb-2 flex-1">
                  {isNe ? '"मुन्धुम" को अर्थ' : 'Meaning of "Mundum"'}
                </h3>
              </div>
              <p className="text-stone-500 font-light leading-relaxed text-lg">
                {isNe
                  ? 'मुन्धुम शब्दले पूर्वी नेपालका आदिवासी किरातीहरूको प्राचीन मौखिक परम्परा, धर्म र मार्गदर्शक दर्शनलाई जनाउँछ। लिखित ग्रन्थहरूमा आधारित धेरै विश्वासहरू भन्दा फरक, मुन्धुम बाँचेको, सास फेरेको र बोलिने छ। यो किरात पहिचान र प्राकृतिक संसारसँगको उनीहरूको गहिरो सम्बन्धलाई परिभाषित गर्ने किंवदन्तीहरू, लोककथा र अनुष्ठानहरूको संग्रह हो।'
                  : 'The word Mundum refers to the ancient oral tradition, religion, and guiding philosophy of the Kirat people—the indigenous inhabitants of eastern Nepal. Unlike many faiths based on written texts, the Mundum is lived, breathed, and spoken. It is a collection of legends, folklore, and rituals that define the Kirat identity and their deep-rooted relationship with the natural world.'}
              </p>
            </div>

            {/* Historical Background */}
            <div className="group">
              <div className="flex items-center gap-6 mb-6">
                <svg
                  className="w-8 h-8 text-[#d97706]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                <h3 className="text-2xl font-heritage text-white uppercase tracking-widest border-b border-stone-800 pb-2 flex-1">
                  {isNe ? 'ऐतिहासिक जराहरू' : 'Historical Roots'}
                </h3>
              </div>
              <p className="text-stone-500 font-light leading-relaxed text-lg">
                {isNe
                  ? 'किरात सभ्यता हिमालयको सबैभन्दा पुरानो सभ्यता मध्ये एक हो, जसको जरा ५,००० वर्ष भन्दा पछाडि फैलिएको छ। तिनीहरू आधुनिक नेपालको एकीकरण हुनु धेरै अघि काठमाडौं उपत्यकाका मूल शासकहरू थिए। यो पदयात्रा राई, लिम्बु, सुनुवार र याख्खा जनजातिहरूको पुर्खाको बसाइँसराइको मार्गलाई पछ्याउँछ।'
                  : 'The Kirat civilization is one of the oldest in the Himalayas, with roots stretching back over 5,000 years. They were the original rulers of the Kathmandu Valley long before the unification of modern Nepal. This trail follows the ancestral migration paths of the Rai, Limbu, Sunuwar, and Yakkha tribes, connecting the lower mid-hills to the high alpine pastures where they have herded sheep and yaks for generations.'}
              </p>
            </div>

            {/* Indigenous Beliefs */}
            <div className="group">
              <div className="flex items-center gap-6 mb-6">
                <svg
                  className="w-8 h-8 text-[#d97706]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
                <h3 className="text-2xl font-heritage text-white uppercase tracking-widest border-b border-stone-800 pb-2 flex-1">
                  {isNe ? 'एक आध्यात्मिक भूगोल' : 'A Spiritual Geography'}
                </h3>
              </div>
              <p className="text-stone-500 font-light leading-relaxed text-lg">
                {isNe
                  ? 'स्थानीयहरूका लागि परिदृश्य पवित्र छ। प्रत्येक गुफा, ताल र शिखरमा देवता र पुर्खाहरूको आत्माको निवास छ। किरातहरू प्रकृतिलाई विजय गर्ने वस्तुको रूपमा होइन, तर सम्मान गरिने नातेदारको रूपमा विश्वास गर्छन्।'
                  : 'For the locals, the landscape is sacred. Every cave, lake, and summit is inhabited by deities and ancestral spirits. The Kirat believe in Animism—where nature is not an object to be conquered, but a relative to be respected. The trail passes through sites of high spiritual energy, such as the sacred lake of Hanspokhari and the summit of Silichung, where shamans (Dhamis) still perform ancient rituals to maintain the balance between man and the wild.'}
              </p>
            </div>

            {/* Why Unique */}
            <div className="bg-stone-900/40 p-10 border border-stone-800 rounded-sm">
              <h4 className="text-[#d97706] font-black mb-6 tracking-widest uppercase text-xs">
                {isNe ? 'विश्वव्यापी सम्पत्ति' : 'A Global Treasure'}
              </h4>
              <p className="text-white font-light text-xl leading-snug">
                {isNe
                  ? 'ट्रेकिङको व्यापारिक संसारमा, मुन्धुम ट्रेल एक सामुदायिक नेतृत्वको डिजिटल तीर्थयात्राको रूपमा उभिएको छ।'
                  : 'In a world of commercialized trekking, the Mundum Trail stands alone as a Community-Led Digital Pilgrimage. It prioritizes the preservation of indigenous life over mass tourism, offering a rare window into a culture that values silence, stories, and the sacredness of the earth.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;

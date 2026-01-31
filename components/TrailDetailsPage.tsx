import React from 'react';
import { MUNDUM_TRAIL_DATA, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import ElevationProfile from './ElevationProfile';
import { Link } from 'react-router-dom';

const TrailDetailsPage: React.FC<{ lang?: Language }> = ({ lang = 'en' }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  const technicalSpecs = [
    {
      label: isNe ? 'कुल दूरी' : 'Total Distance',
      value: isNe ? '७२ कि.मी.' : '72 km / 44.7 miles',
      desc: isNe ? 'मुख्य पर्वतमाला' : 'Main ridge circuit',
    },
    {
      label: isNe ? 'अवधि' : 'Duration',
      value: isNe ? '९-११ दिन' : '9-11 Days',
      desc: isNe ? 'यात्राको गति अनुसार' : 'Depending on pace and side treks',
    },
    {
      label: isNe ? 'उच्चतम बिन्दु' : 'Highest Point',
      value: isNe ? '४,१५५ मि.' : '4,155 m / 13,632 ft',
      desc: isNe ? 'सिलिचुङ चुचुरो' : 'Silichung Peak Summit',
    },
    {
      label: isNe ? 'कुल आरोहण' : 'Total Ascent',
      value: '≈ 4,800 m',
      desc: isNe ? 'जम्मा उचाइ लाभ' : 'Cumulative elevation gain',
    },
    {
      label: isNe ? 'कठिनाई' : 'Difficulty',
      value: isNe ? 'मध्यम देखि चुनौतीपूर्ण' : 'Moderate to Challenging',
      desc: isNe ? 'उच्च पदयात्रा' : 'Remote high-altitude ridge walking',
    },
    {
      label: isNe ? 'आवास' : 'Accommodation',
      value: isNe ? 'चिया घर र होमस्टे' : 'Tea Houses & Homestays',
      desc: isNe ? 'परम्परागत समुदाय' : 'Traditional community lodges',
    },
  ];

  const gearChecklist = [
    {
      category: isNe ? 'लुगाफाटा' : 'Clothing',
      items: isNe
        ? [
            'आधार तह',
            'न्यानो लुगा',
            'वाटरप्रूफ ज्याकेट',
            'ट्रेकिङ पाइन्ट',
            'टोपी',
          ]
        : [
            'Moisture-wicking base layers',
            'Insulating mid-layer (fleece/down)',
            'Waterproof shell jacket',
            'Trekking pants (convertible)',
            'Warm hat & sun hat',
          ],
    },
    {
      category: isNe ? 'जुत्ता' : 'Footwear',
      items: isNe
        ? ['ट्रेकिङ बुट', 'चप्पल', 'न्यानो मोजा']
        : [
            'Broken-in trekking boots',
            'Camp shoes/sandals',
            'Moisture-wicking wool socks (3-4 pairs)',
          ],
    },
    {
      category: isNe ? 'उपकरण' : 'Equipment',
      items: isNe
        ? ['ब्याकप्याक', 'ट्रेकिङ स्टिक', 'स्लिपिङ ब्याग', 'टर्च']
        : [
            '40-50L Backpack',
            'Trekking poles (highly recommended)',
            'Sleeping bag (rated to -10°C)',
            'Headlamp with extra batteries',
          ],
    },
    {
      category: isNe ? 'व्यक्तिगत' : 'Personal',
      items: isNe
        ? ['पानीको बोतल', 'सनस्क्रिन', 'प्राथमिक उपचार किट', 'साबुन मन्जन']
        : [
            'Reusable water bottle & purification tablets',
            'Sunscreen (SPF 50+)',
            'Personal First Aid kit',
            'Biodegradable toiletries',
          ],
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-[#020602]">
      <div className="max-w-7xl mx-auto px-6">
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
        <div className="mb-24 lg:flex gap-16 items-end">
          <div className="flex-1">
            <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
              {t.technicalSpecs}
            </span>
            <h1 className="text-5xl md:text-8xl font-heritage text-white mb-8">
              {isNe ? 'मुन्धुम ट्रेल विवरण' : 'Mundum Trail Details'}
            </h1>
            <p className="text-stone-500 font-light max-w-2xl leading-relaxed text-lg">
              {isNe
                ? 'मुन्धुम ट्रेल एउटा मार्ग मात्र होइन; यो किरात सभ्यताको हृदयको माध्यमबाट उच्च-उचाइको तीर्थयात्रा हो।'
                : 'The Mundum Trail is not just a path; it is a high-altitude pilgrimage through the heart of Kirat civilization. This technical guide provides everything you need to prepare for the ridge.'}
            </p>
          </div>
          <div className="mt-12 lg:mt-0 lg:w-1/3 p-8 border border-stone-800 bg-stone-900/10 rounded-sm">
            <h3 className="text-white font-heritage text-xl mb-4">
              {t.permits}
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-stone-400 text-sm">
                <span className="text-[#d97706]">●</span> TIMS Card
              </li>
              <li className="flex gap-3 text-stone-400 text-sm">
                <span className="text-[#d97706]">●</span>{' '}
                {isNe
                  ? 'स्थानीय सरकार अनुमतिपत्र (भोजपुर/खोटाङ)'
                  : 'Local Government Entry Permit (Bhojpur/Khotang)'}
              </li>
            </ul>
          </div>
        </div>

        {/* Technical Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {technicalSpecs.map((spec, i) => (
            <div
              key={i}
              className="p-8 border border-stone-800 bg-stone-900/5 hover:border-[#d97706]/40 transition-colors rounded-sm"
            >
              <p className="text-stone-500 text-[10px] uppercase font-black tracking-widest mb-2">
                {spec.label}
              </p>
              <p className="text-3xl font-heritage text-white mb-2">
                {spec.value}
              </p>
              <p className="text-stone-600 text-sm italic">{spec.desc}</p>
            </div>
          ))}
        </div>

        {/* Elevation Profile Segment */}
        <div className="mb-32">
          <ElevationProfile lang={lang} />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-800">
                  <th className="py-4 text-[10px] font-black uppercase tracking-widest text-stone-500">
                    {isNe ? 'मीलेस्टोन' : 'Milestone'}
                  </th>
                  <th className="py-4 text-[10px] font-black uppercase tracking-widest text-stone-500">
                    {isNe ? 'उचाइ (मि.)' : 'Elevation (M)'}
                  </th>
                  <th className="py-4 text-[10px] font-black uppercase tracking-widest text-stone-500">
                    {isNe ? 'दैनिक परिवर्तन' : 'Daily Delta'}
                  </th>
                  <th className="py-4 text-[10px] font-black uppercase tracking-widest text-stone-500">
                    {isNe ? 'वनस्पति क्षेत्र' : 'Flora/Fauna Zone'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {MUNDUM_TRAIL_DATA.map((day, i) => {
                  const prevElevation =
                    i === 0 ? 1400 : MUNDUM_TRAIL_DATA[i - 1].elevation;
                  const delta = day.elevation - prevElevation;
                  return (
                    <tr
                      key={i}
                      className="border-b border-stone-900/50 hover:bg-stone-900/20 transition-colors"
                    >
                      <td className="py-6 pr-4">
                        <p className="text-white font-heritage text-lg">
                          {isNe ? day.locationNe : day.location}
                        </p>
                        <p className="text-[8px] text-stone-600 font-black uppercase tracking-widest">
                          {isNe ? 'दिन' : 'Day'} {day.day}
                        </p>
                      </td>
                      <td className="py-6 text-white font-heritage text-xl">
                        {day.elevation}m
                      </td>
                      <td
                        className={`py-6 font-bold text-xs ${delta >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}
                      >
                        {delta >= 0 ? '+' : ''}
                        {delta}m
                      </td>
                      <td className="py-6 text-stone-500 text-xs font-light italic">
                        {isNe
                          ? day.elevation > 4000
                            ? 'अल्पाइन टुन्ड्रा'
                            : day.elevation > 3000
                              ? 'सब-अल्पाइन'
                              : 'शीतोष्ण वन'
                          : day.elevation > 4000
                            ? 'Alpine Tundra'
                            : day.elevation > 3000
                              ? 'Sub-Alpine'
                              : 'Temperate Forest'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Itinerary */}
        <div className="mb-32">
          <h2 className="text-4xl font-heritage text-white mb-16 text-center">
            {isNe ? 'दिन-दिनको यात्रा' : 'Day-by-Day Journey'}
          </h2>
          <div className="space-y-12">
            {MUNDUM_TRAIL_DATA.map((day, i) => (
              <div
                key={i}
                className="group relative grid lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-1 text-center py-4">
                  <span className="text-4xl font-heritage text-stone-800 group-hover:text-[#d97706] transition-colors">
                    {String(day.day).padStart(2, '0')}
                  </span>
                  <div className="mt-2 w-px h-full bg-stone-900 mx-auto hidden lg:block"></div>
                </div>
                <div className="lg:col-span-11 p-8 md:p-12 bg-stone-900/10 border border-stone-800 rounded-sm group-hover:border-stone-700 transition-all flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/3 shrink-0 aspect-video md:aspect-square overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img
                      src={day.image}
                      alt={isNe ? day.locationNe : day.location}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                      <div>
                        <h3 className="text-3xl font-heritage text-white mb-1">
                          {isNe ? day.locationNe : day.location}
                        </h3>
                        <p className="text-[#d97706] text-[10px] font-black uppercase tracking-widest">
                          {day.elevation}m {isNe ? 'उचाइ' : 'Elevation'}
                        </p>
                      </div>
                      <div className="px-4 py-2 bg-stone-800/50 text-stone-400 text-[9px] font-black uppercase tracking-widest">
                        {isNe
                          ? `करिब ${day.distance} कि.मी.`
                          : `Approx ${day.distance} KM`}
                      </div>
                    </div>
                    <p className="text-stone-500 font-light leading-relaxed mb-8">
                      {isNe ? day.descriptionNe : day.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(isNe ? day.highlightsNe : day.highlights).map(
                        (h, j) => (
                          <span
                            key={j}
                            className="text-[8px] font-black uppercase tracking-widest px-3 py-1 bg-stone-950 text-stone-400 border border-stone-900"
                          >
                            {h}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Packing List */}
        <div className="p-12 md:p-20 bg-stone-950 border border-stone-800 rounded-sm">
          <h2 className="text-4xl font-heritage text-white mb-16 text-center uppercase tracking-widest">
            {isNe ? t.gearList : 'The Pack List'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {gearChecklist.map((cat, i) => (
              <div key={i}>
                <h3 className="text-[#d97706] font-heritage text-xl mb-6 border-b border-[#d97706]/20 pb-2">
                  {cat.category}
                </h3>
                <ul className="space-y-4">
                  {cat.items.map((item, j) => (
                    <li
                      key={j}
                      className="text-stone-500 text-sm font-light leading-snug flex gap-3"
                    >
                      <span className="text-stone-800 inline-block mt-1.5 w-1 h-1 rounded-full bg-stone-800"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-32 text-center p-16 border-t border-stone-900">
          <h3 className="text-2xl font-heritage text-white mb-8">
            {isNe ? 'पदयात्राको लागि तयार हुनुहुन्छ?' : 'Ready for the Ridge?'}
          </h3>
          <button className="px-12 py-6 bg-[#d97706] text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all shadow-2xl">
            {isNe ? 'पूर्ण योजना डाउनलोड गर्नुहोस्' : 'DOWNLOAD FULL PDF GUIDE'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrailDetailsPage;

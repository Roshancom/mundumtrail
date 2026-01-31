import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TRANSLATIONS, MUNDUM_TRAIL_DATA } from '../constants';
import { Language } from '../types';

interface TrailInfoProps {
  lang?: Language;
}

const TrailInfo: React.FC<TrailInfoProps> = ({ lang = 'en' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    const el = document.getElementById('trail-stats-trigger');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      label: isNe ? 'कुल दूरी' : 'Total Distance',
      value: isNe ? '~७२ कि.मी.' : '~72 KM',
      sub: isNe ? 'पहाडी भूभाग' : 'Mountainous Terrain',
    },
    {
      label: isNe ? 'उच्चतम बिन्दु' : 'Highest Point',
      value: isNe ? '४,१५५ मि.' : '4,155 M',
      sub: isNe ? 'सिलिचुङ चुचुरो' : 'Silichung Peak',
    },
    {
      label: isNe ? 'अवधि' : 'Duration',
      value: isNe ? '९-१० दिन' : '9-10 Days',
      sub: isNe ? 'पवित्र गति' : 'Sacred Pace',
    },
    {
      label: isNe ? 'कठिनाई' : 'Difficulty',
      value: isNe ? 'मध्यम' : 'Moderate',
      sub: isNe ? 'उच्च उचाइ' : 'High Altitude',
    },
  ];

  const routeDetails = [
    {
      label: isNe ? 'सुरुवात बिन्दु' : 'Starting Point',
      value: isNe ? 'तावाभञ्याङ' : 'Tawabhanjhyang',
      detail: isNe ? 'भोजपुर/खोटाङ सीमा' : 'Bhojpur/Khotang Border',
    },
    {
      label: isNe ? 'अन्त्य बिन्दु' : 'Ending Point',
      value: isNe ? 'सिलिचुङ चुचुरो' : 'Silichung Peak',
      detail: isNe ? 'पवित्र शिखर' : 'Sacred Summit Climax',
    },
    {
      label: isNe ? 'उत्तम मौसम' : 'Best Season',
      value: isNe ? 'चैत्र - जेठ' : 'Mar - May',
      detail: isNe ? 'गुराँस फुल्ने समय' : 'Rhododendron Bloom',
    },
    {
      label: isNe ? 'दोस्रो मौसम' : 'Secondary',
      value: isNe ? 'असोज - मंसिर' : 'Sep - Nov',
      detail: isNe ? 'सफा मौसम' : 'Crystal Clear Skies',
    },
  ];

  const landmarks = [
    {
      x: 50,
      y: 350,
      elevation: 2500,
      label: isNe ? 'तावाभञ्याङ' : 'Tawabhanjyang',
      type: 'start',
    },
    {
      x: 150,
      y: 160,
      elevation: 3010,
      label: isNe ? 'टेम्के शिखर' : 'Temke Peak',
      type: 'peak',
    },
    {
      x: 250,
      y: 240,
      elevation: 2351,
      label: isNe ? 'चखेवा' : 'Chakhewa',
      type: 'peak',
    },
    {
      x: 380,
      y: 140,
      elevation: 3122,
      label: isNe ? 'मैयुङ हंसपोखरी' : 'Maiyung Hanspokhari',
      type: 'peak',
    },
    {
      x: 550,
      y: 100,
      elevation: 3348,
      label: isNe ? 'साल्पापोखरी' : 'Salpapokhari',
      type: 'peak',
    },
    {
      x: 750,
      y: 30,
      elevation: 4155,
      label: isNe ? 'सिलिचुङ चुचुरो' : 'Silichung Peak',
      type: 'main-peak',
    },
  ];

  const pathD = landmarks.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    return `${acc} L ${point.x} ${point.y}`;
  }, '');

  return (
    <section id="stats" className="py-32 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className="grid lg:grid-cols-12 gap-16 items-start"
          id="trail-stats-trigger"
        >
          {/* Technical Data Column */}
          <div className="lg:col-span-4 space-y-12">
            <div>
              <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
                {isNe ? 'प्राविधिक विवरण' : 'Technical Specifications'}
              </span>
              <h2 className="text-4xl font-heritage text-white mb-8">
                {isNe ? 'ट्रेल मेट्रिक्स' : 'Trail Metrics'}
              </h2>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="bg-stone-900/40 border border-stone-800 p-6 rounded-sm"
                  >
                    <p className="text-stone-500 text-[10px] uppercase font-black tracking-widest mb-1">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-heritage text-white mb-1">
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-[#d97706] font-light">
                      {stat.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {routeDetails.map((detail, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-b border-stone-900 pb-4"
                >
                  <div>
                    <p className="text-stone-500 text-[9px] uppercase font-black tracking-widest">
                      {detail.label}
                    </p>
                    <p className="text-white font-medium">{detail.value}</p>
                  </div>
                  <p className="text-stone-600 text-xs font-light italic">
                    {detail.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <Link
                to="/details"
                className="inline-block w-full py-5 bg-[#d97706]/5 border border-[#d97706]/40 text-[#d97706] text-[10px] font-black uppercase text-center tracking-[0.4em] hover:bg-[#d97706] hover:text-white transition-all"
              >
                {isNe ? 'ट्रेल प्राविधिक विवरण' : 'TRAIL TECHNICAL DETAILS'}
              </Link>
              <div className="mt-4">
                <Link
                  to="/permits"
                  className="block text-[9px] text-stone-600 hover:text-[#d97706] transition-colors text-center uppercase tracking-widest font-black"
                >
                  {isNe
                    ? 'अनुमति र व्यवस्थापन हेर्नुहोस्'
                    : 'VIEW PERMITS & LOGISTICS'}{' '}
                  →
                </Link>
              </div>
              <p className="text-stone-700 text-[9px] mt-2 text-center uppercase tracking-widest italic">
                {isNe
                  ? 'पूर्ण कार्यतालिका, सामान सूची र प्राविधिक विवरणहरू'
                  : 'Full itinerary, gear list & technical specs'}
              </p>
            </div>
          </div>

          {/* Visual Map Column */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video bg-stone-900/20 border border-stone-800 rounded-sm overflow-hidden p-6 md:p-12 flex items-center justify-center">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <pattern
                      id="grid"
                      width="10"
                      height="10"
                      patternUnits="userSpaceOnUse"
                    >
                      <pattern
                        id="grid"
                        width="10"
                        height="10"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 10 0 L 0 0 0 10"
                          fill="none"
                          stroke="#d97706"
                          strokeWidth="0.1"
                        />
                      </pattern>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Elevation Reference Lines */}
              {[4000, 3000, 2000, 1000].map((h) => {
                const y = 350 - ((h - 1000) / 3200) * 320; // Rough mapping
                return (
                  <g key={h}>
                    <line
                      x1="40"
                      y1={y}
                      x2="760"
                      y2={y}
                      stroke="#1c1917"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <text
                      x="35"
                      y={y + 3}
                      textAnchor="end"
                      fill="#444"
                      className="text-[8px] font-black"
                    >
                      {h}m
                    </text>
                  </g>
                );
              })}

              {/* Animated SVG Route Map */}
              <svg
                className="w-full h-full relative z-10 overflow-visible"
                viewBox="0 0 800 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d={pathD}
                  stroke="#1c1917"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={pathD}
                  stroke="#d97706"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1500"
                  strokeDashoffset={isVisible ? '0' : '1500'}
                  className="transition-all duration-[4000ms] ease-out"
                />

                {landmarks.map((landmark, idx) => {
                  const isMainPeak = landmark.type === 'main-peak';
                  const isAnyPeak = landmark.type === 'peak' || isMainPeak;

                  return (
                    <g
                      key={idx}
                      className={`transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                      style={{ transitionDelay: `${idx * 400}ms` }}
                    >
                      <circle
                        cx={landmark.x}
                        cy={landmark.y}
                        r={isMainPeak ? 10 : isAnyPeak ? 7 : 6}
                        fill={isAnyPeak ? '#d97706' : 'white'}
                        className={isAnyPeak ? 'animate-pulse' : ''}
                      />
                      {isAnyPeak && (
                        <path
                          d={`M ${landmark.x - 20} ${landmark.y} L ${landmark.x} ${landmark.y - 45} L ${landmark.x + 20} ${landmark.y} Z`}
                          fill="#d97706"
                          fillOpacity="0.25"
                          stroke="#d97706"
                          strokeWidth="0.5"
                        />
                      )}
                      <text
                        x={landmark.x}
                        y={
                          landmark.y +
                          (isMainPeak ? -65 : idx % 2 === 0 ? -45 : 45)
                        }
                        textAnchor="middle"
                        fill={isAnyPeak ? '#d97706' : 'white'}
                        className={`${isMainPeak ? 'text-[18px] font-bold' : isAnyPeak ? 'text-[13px] font-medium' : 'text-[10px]'} font-heritage uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] select-none`}
                      >
                        {landmark.label}
                      </text>
                      <text
                        x={landmark.x}
                        y={
                          landmark.y +
                          (isMainPeak ? -50 : idx % 2 === 0 ? -30 : 60)
                        }
                        textAnchor="middle"
                        fill="#666"
                        className="text-[9px] font-black tracking-widest uppercase select-none"
                      >
                        {landmark.elevation}m
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="absolute bottom-8 right-8 text-right hidden md:block bg-black/40 backdrop-blur-sm p-4 border border-stone-900 rounded-sm">
                <p className="text-[#d97706] text-[10px] font-black uppercase tracking-[0.3em] mb-1">
                  {isNe ? 'जलवायु प्रोफाइल' : 'Climatic Profile'}
                </p>
                <p className="text-white text-xs font-light">
                  {isNe
                    ? 'उपोष्णकटिबंधीय (तल्लो) देखि अल्पाइन (शिखर)'
                    : 'Sub-tropical (Lower) to Alpine (Summit)'}
                </p>
                <p className="text-stone-500 text-[10px] mt-2 italic">
                  {isNe
                    ? 'उच्च उचाइमा कठिन भूभाग र पातलो हावा'
                    : 'Extreme terrain and thinning air at altitude'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrailInfo;

import React, { useRef, useState, useEffect } from 'react';
import {
  ROUTE_KATHMANDU_SILICHUNG,
  ROUTE_TAWABHANJYANG_SILICHUNG,
} from '../constants';
import { Language } from '../types';

interface InteractiveJourneyProps {
  lang?: Language;
}

const InteractiveJourney: React.FC<InteractiveJourneyProps> = ({
  lang = 'en',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [selectedRoute, setSelectedRoute] = useState<
    'tawabhanjyang' | 'kathmandu'
  >('tawabhanjyang');
  const [activeLandmark, setActiveLandmark] = useState(0);
  const [footsteps, setFootsteps] = useState<
    { id: number; left: number; top: number; side: 'left' | 'right' }[]
  >([]);

  const footstepId = useRef(0);
  const lastScrollY = useRef(0);

  const isNe = lang === 'ne';

  const routeData =
    selectedRoute === 'tawabhanjyang'
      ? ROUTE_TAWABHANJYANG_SILICHUNG
      : ROUTE_KATHMANDU_SILICHUNG;

  const SCROLL_PER_LANDMARK = 120;
  const sectionHeightVh = routeData.length * SCROLL_PER_LANDMARK;

  const totalDistance = routeData.reduce((acc, curr) => acc + curr.distance, 0);

  const handleScroll = () => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    const sectionHeight = rect.height - windowHeight;
    const scrollY = -rect.top;

    const currentProgress = Math.min(1, Math.max(0, scrollY / sectionHeight));

    setProgress(currentProgress);

    const landmarkIndex = Math.floor(currentProgress * routeData.length);
    setActiveLandmark(Math.min(landmarkIndex, routeData.length - 1));

    window.requestAnimationFrame(() => {
      const currentScrollY = window.scrollY;
      const diff = Math.abs(currentScrollY - lastScrollY.current);

      if (diff > 80 && rect.top < 100 && rect.bottom > 0) {
        const side = footstepId.current % 2 === 0 ? 'left' : 'right';

        const newStep = {
          id: footstepId.current++,
          left:
            side === 'left' ? 45 + Math.random() * 5 : 50 + Math.random() * 5,
          top: 40 + Math.random() * 20,
          side,
        };

        setFootsteps((prev) => [...prev.slice(-8), newStep]);
        lastScrollY.current = currentScrollY;
      }
    });
  };

  useEffect(() => {
    setProgress(0);
    setActiveLandmark(0);
    setFootsteps([]);
    lastScrollY.current = window.scrollY;

    if (containerRef.current) {
      const top =
        window.scrollY + containerRef.current.getBoundingClientRect().top;

      window.scrollTo({
        top,
        behavior: 'instant' as ScrollBehavior,
      });
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedRoute]);

  const numSegments = routeData.length - 1;
  const totalScaledProgress = progress * numSegments;
  const floorIndex = Math.floor(totalScaledProgress);
  const ceilIndex = Math.min(floorIndex + 1, numSegments);
  const localProgress = totalScaledProgress - floorIndex;

  const currentDistance = (progress * totalDistance).toFixed(1);

  const currentElevation = Math.round(
    routeData[floorIndex].elevation +
      (routeData[ceilIndex].elevation - routeData[floorIndex].elevation) *
        localProgress
  );

  return (
    <section
      ref={containerRef}
      id="journey"
      className="relative bg-black"
      style={{ height: `${sectionHeightVh}vh` }}
    >
      {/* Fixed UI Overlay */}
      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">
        {/* Dynamic Background Image */}
        <div className="absolute inset-0 z-0">
          {routeData.map((point, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${activeLandmark === idx ? 'opacity-100' : 'opacity-0'}`}
              style={{
                backgroundImage: `url(${point.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        {/* Footsteps Visualization */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden opacity-30 md:opacity-50">
          {footsteps.map((step) => (
            <div
              key={step.id}
              className={`footstep animate-walk ${step.side === 'left' ? 'footstep-left' : 'footstep-right'}`}
              style={{ left: `${step.left}%`, top: `${step.top}%` }}
            />
          ))}
        </div>

        {/* Trail Data HUD */}
        <div className="absolute top-24 md:top-32 left-6 md:left-12 z-20 pointer-events-auto max-w-[calc(100vw-3rem)] md:max-w-2xl">
          <div className="space-y-6 md:space-y-8">
            {/* Route Selector - Two Independent Entrances */}
            <div className="flex flex-col md:flex-row gap-3 pointer-events-auto">
              <div className="bg-black/40 backdrop-blur-md p-1 border border-stone-800 rounded-sm flex gap-1">
                <button
                  onClick={() => setSelectedRoute('tawabhanjyang')}
                  className={`text-[8px] md:text-[9px] px-3 py-2 transition-all font-black tracking-widest ${selectedRoute === 'tawabhanjyang' ? 'bg-[#d97706] text-white' : 'text-stone-500 hover:text-white'}`}
                >
                  {isNe
                    ? 'विकल्प १: तावाभञ्याङ सुरुवात (प्राचीन मार्ग)'
                    : 'OPTION 1: TAWABHANJYANG START (ORIGINAL RIDGE)'}
                </button>

                <button
                  onClick={() => setSelectedRoute('kathmandu')}
                  className={`text-[8px] md:text-[9px] px-3 py-2 transition-all font-black tracking-widest ${selectedRoute === 'kathmandu' ? 'bg-[#d97706] text-white' : 'text-stone-500 hover:text-white'}`}
                >
                  {isNe
                    ? 'विकल्प २: काठमाडौं सीधा सुरुवात (चखेवा)'
                    : 'OPTION 2: KATHMANDU DIRECT (GATEWAY START)'}
                </button>
              </div>
            </div>

            <div className="flex gap-8 md:gap-12 w-max">
              <div>
                <p className="text-[#d97706] text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em] mb-2 drop-shadow-md">
                  {isNe ? 'वर्तमान अभियान' : 'Current Expedition'}
                </p>
                <h3 className="text-3xl md:text-6xl font-heritage text-white drop-shadow-lg [text-shadow:_2px_2px_10px_rgb(0_0_0_/_60%)] leading-tight">
                  {isNe
                    ? routeData[activeLandmark]?.locationNe.split('बाट')[0]
                    : routeData[activeLandmark]?.location.split(' to ')[0]}
                </h3>
              </div>
            </div>

            {/* Distance and Altitude Subtext */}
            <div className="flex flex-wrap gap-2 md:gap-3 animate-fadeIn">
              <div className="group flex items-center gap-2 bg-gradient-to-r from-[#d97706]/10 to-transparent backdrop-blur-sm px-3 py-2 rounded-full border border-[#d97706]/20 hover:border-[#d97706]/40 transition-all duration-300 hover:scale-105">
                <div className="p-1 bg-[#d97706]/20 rounded-full group-hover:bg-[#d97706]/30 transition-colors">
                  <svg
                    className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#d97706] group-hover:scale-110 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                </div>
                <span className="text-[11px] md:text-[12px] font-medium text-white/90 tracking-wide whitespace-nowrap">
                  <span className="text-[#d97706] font-bold">
                    {currentDistance}
                  </span>{' '}
                  km{' '}
                  <span className="text-[9px] md:text-[10px] text-stone-400/80 uppercase tracking-wide">
                    {isNe ? 'दूरी' : 'dist'}
                  </span>
                </span>
              </div>

              <div className="group flex items-center gap-2 bg-gradient-to-r from-[#d97706]/10 to-transparent backdrop-blur-sm px-3 py-2 rounded-full border border-[#d97706]/20 hover:border-[#d97706]/40 transition-all duration-300 hover:scale-105">
                <div className="p-1 bg-[#d97706]/20 rounded-full group-hover:bg-[#d97706]/30 transition-colors">
                  <svg
                    className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#d97706] group-hover:scale-110 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 10l7-7m0 0l7 7m-7-7v18"
                    />
                  </svg>
                </div>
                <span className="text-[11px] md:text-[12px] font-medium text-white/90 tracking-wide whitespace-nowrap">
                  <span className="text-[#d97706] font-bold">
                    {currentElevation}
                  </span>{' '}
                  m{' '}
                  <span className="text-[9px] md:text-[10px] text-stone-400/80 uppercase tracking-wide">
                    {isNe ? 'उचाइ' : 'alt'}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Progress Line */}
        <div className="absolute top-0 bottom-0 right-6 md:right-24 w-[1px] md:w-1 bg-stone-900 overflow-hidden">
          <div
            className="w-full bg-[#d97706] shadow-[0_0_15px_rgba(217,119,6,0.8)] origin-top will-change-transform"
            style={{
              transform: `scaleY(${progress})`,
              transition: 'transform 0.1s linear',
            }}
          />
          {routeData.map((_, idx) => (
            <div
              key={idx}
              className={`absolute left-1/2 -translate-x-1/2 w-2 h-2 md:w-3 md:h-3 rounded-full border transition-colors duration-500 ${
                progress >= idx / (routeData.length - 1)
                  ? 'bg-[#d97706] border-[#d97706]'
                  : 'bg-black border-stone-800'
              }`}
              style={{ top: `${(idx / (routeData.length - 1)) * 100}%` }}
            />
          ))}
        </div>

        {/* Narrative Content */}
        <div className="absolute bottom-16 md:bottom-24 left-6 md:left-12 max-w-sm md:max-w-xl z-20 pointer-events-auto">
          <div className="space-y-4 md:space-y-6">
            <div className="flex flex-wrap gap-2">
              {(isNe
                ? routeData[activeLandmark]?.highlightsNe
                : routeData[activeLandmark]?.highlights
              )?.map((h, i) => (
                <span
                  key={i}
                  className="text-[8px] font-black uppercase tracking-widest bg-[#d97706]/10 text-[#d97706] px-3 py-1 border border-[#d97706]/20 rounded-full"
                >
                  {h}
                </span>
              ))}
            </div>
            <p className="text-base md:text-2xl text-stone-300 font-light italic leading-relaxed">
              "
              {isNe
                ? routeData[activeLandmark]?.descriptionNe
                : routeData[activeLandmark]?.description}
              "
            </p>
            <div className="pt-2 md:pt-4 flex items-center gap-4 text-[#d97706] text-[10px] md:text-[12px] font-black uppercase tracking-[0.3em] animate-pulse drop-shadow-md">
              <svg
                className="w-5 h-5 md:w-6 md:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
              {isNe ? 'पदयात्राको लागि स्क्रोल गर्नुहोस्' : 'Scroll to Hike'}
            </div>
          </div>
        </div>

        {/* Visual Map Icon */}
        <div className="absolute bottom-8 right-16 md:right-32 z-20 pointer-events-auto hidden sm:block">
          <div className="relative w-16 h-16 md:w-24 md:h-24 flex items-center justify-center opacity-40">
            <svg
              className="w-full h-full text-stone-800 rotate-45"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M50 5 L55 45 L95 50 L55 55 L50 95 L45 55 L5 50 L45 45 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveJourney;

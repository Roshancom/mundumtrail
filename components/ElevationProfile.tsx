import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  Scatter,
} from 'recharts';
import { MUNDUM_TRAIL_DATA, TRANSLATIONS } from '../constants';
import { Language } from '../types';

// Process data to calculate cumulative distance for a more accurate X-axis
const processedData = MUNDUM_TRAIL_DATA.reduce((acc, point, i) => {
  const prevDistance = i === 0 ? 0 : acc[i - 1].cumulativeDistance;
  acc.push({
    ...point,
    cumulativeDistance: prevDistance + point.distance,
    displayX: prevDistance + point.distance,
    name: `Day ${point.day}`,
  });
  return acc;
}, [] as any[]);

const CustomTooltip = ({ active, payload, lang }: any) => {
  const isNe = lang === 'ne';
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#020602] border border-[#d97706]/30 p-5 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md">
        <p className="text-[#d97706] text-[10px] font-black uppercase tracking-widest mb-1">
          {isNe ? 'दिन' : 'Day'} {data.day} •{' '}
          {isNe ? data.locationNe : data.location}
        </p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-heritage text-white">
            {data.elevation}
          </span>
          <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">
            {isNe ? 'मिटर' : 'Meters'}
          </span>
        </div>
        <div className="mt-3 pt-3 border-t border-stone-900 flex justify-between gap-8">
          <div>
            <p className="text-[8px] text-stone-600 font-black uppercase tracking-widest">
              {isNe ? 'प्रगति' : 'Progress'}
            </p>
            <p className="text-xs text-stone-400">
              {data.cumulativeDistance} KM
            </p>
          </div>
          <div>
            <p className="text-[8px] text-stone-600 font-black uppercase tracking-widest">
              {isNe ? 'तीव्रता' : 'Intensity'}
            </p>
            <p className="text-xs text-[#d97706]">
              {isNe
                ? data.elevation > 3500
                  ? 'अत्यधिक'
                  : data.elevation > 2500
                    ? 'मध्यम'
                    : 'सामान्य'
                : data.elevation > 3500
                  ? 'Extreme'
                  : data.elevation > 2500
                    ? 'Moderate'
                    : 'Mild'}
            </p>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const ElevationProfile: React.FC<{ lang?: Language }> = ({ lang = 'en' }) => {
  const isNe = lang === 'ne';
  return (
    <div className="relative w-full bg-[#020602]/40 p-8 md:p-12 rounded-sm border border-stone-900 overflow-hidden group">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#d97706]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-900/5 blur-[150px] pointer-events-none" />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <span className="text-[#d97706] font-black mb-2 block tracking-[0.5em] uppercase text-[10px]">
            {isNe ? 'उचाइ प्रोफाइल' : 'Altimetric Visualization'}
          </span>
          <h3 className="text-3xl font-heritage text-white tracking-widest uppercase">
            {isNe ? 'पर्वतमाला प्रोफाइल' : 'The Ridge Profile'}
          </h3>
        </div>
        <div className="flex gap-8">
          <div className="text-center">
            <p className="text-[9px] text-stone-600 font-black uppercase tracking-widest mb-1">
              {isNe ? 'अधिकतम उचाइ' : 'Max Elevation'}
            </p>
            <p className="text-xl font-heritage text-white">4,155m</p>
          </div>
          <div className="text-center border-l border-stone-900 pl-8">
            <p className="text-[9px] text-stone-600 font-black uppercase tracking-widest mb-1">
              {isNe ? 'कुल आरोहण' : 'Total Ascent'}
            </p>
            <p className="text-xl font-heritage text-white">~4.8km</p>
          </div>
        </div>
      </div>

      <div className="h-[400px] w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={processedData}
            margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
          >
            {/* ... defs same ... */}
            <defs>
              <linearGradient
                id="elevationGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#d97706" stopOpacity={0.4} />
                <stop offset="50%" stopColor="#d97706" stopOpacity={0.1} />
                <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
              </linearGradient>
              <filter id="shadow" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                <feOffset dx="0" dy="10" result="offsetblur" />
                <feFlood floodColor="#d97706" floodOpacity="0.5" />
                <feComposite in2="offsetblur" operator="in" />
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#1c1917"
            />

            <XAxis
              dataKey="displayX"
              stroke="#44403c"
              fontSize={9}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}km`}
              dy={20}
            />

            <YAxis
              stroke="#44403c"
              fontSize={9}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}m`}
              domain={[0, 4500]}
              dx={-10}
            />

            <Tooltip
              content={<CustomTooltip lang={lang} />}
              cursor={{
                stroke: '#d97706',
                strokeWidth: 1,
                strokeDasharray: '5 5',
              }}
            />

            {/* Threshold Reference Lines */}
            <ReferenceLine
              y={3000}
              stroke="#10b981"
              strokeDasharray="3 3"
              strokeOpacity={0.2}
              label={{
                position: 'right',
                value: isNe ? 'उच्च उचाइ (३ के)' : 'High Altitude (3k)',
                fill: '#10b981',
                fontSize: 8,
                fontWeight: 'bold',
              }}
            />
            <ReferenceLine
              y={4000}
              stroke="#ef4444"
              strokeDasharray="3 3"
              strokeOpacity={0.2}
              label={{
                position: 'right',
                value: isNe ? 'अत्यधिक (४ के)' : 'Extreme (4k)',
                fill: '#ef4444',
                fontSize: 8,
                fontWeight: 'bold',
              }}
            />

            <Area
              type="monotone"
              dataKey="elevation"
              stroke="#d97706"
              fillOpacity={1}
              fill="url(#elevationGradient)"
              strokeWidth={4}
              animationDuration={2500}
              filter="url(#shadow)"
              dot={{ r: 3, fill: '#020602', stroke: '#d97706', strokeWidth: 2 }}
              activeDot={{
                r: 6,
                fill: '#d97706',
                stroke: '#fff',
                strokeWidth: 2,
              }}
            />

            <Area
              type="monotone"
              dataKey="elevation"
              stroke="none"
              fill="#fbbf24"
              fillOpacity={0.05}
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8 flex flex-wrap justify-between items-center gap-4">
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#d97706]"></div>
            <span className="text-[8px] text-stone-500 font-black uppercase tracking-widest">
              {isNe ? 'मुख्य ट्रेल' : 'Main Ridge Trail'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-stone-800"></div>
            <span className="text-[8px] text-stone-500 font-black uppercase tracking-widest">
              {isNe ? 'वायुमण्डलीय चाप रेखाहरू' : 'Atmospheric Pressure Lines'}
            </span>
          </div>
        </div>
        <p className="text-stone-700 text-[9px] uppercase tracking-widest italic">
          {isNe
            ? 'स्पष्टताका लागि प्रोफाइल २.५ गुणा बढाइएको छ'
            : 'Vertical exaggeration: 2.5x for clarity'}
        </p>
      </div>
    </div>
  );
};

export default ElevationProfile;

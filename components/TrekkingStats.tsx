import React, { useEffect, useState, useRef } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { TREKKING_VISITOR_STATS, TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface TrekkingStatsProps {
  lang?: Language;
}

const AnimatedCounter = ({
  value,
  duration = 2000,
  suffix = '',
}: {
  value: number;
  duration?: number;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasStarted(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalMiliseconds = duration;
    let timer = setInterval(() => {
      start += Math.ceil(end / (duration / 50));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [hasStarted, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const TrekkingStats: React.FC<TrekkingStatsProps> = ({ lang = 'en' }) => {
  const isNe = lang === 'ne';

  return (
    <section
      id="stats-deep"
      className="py-32 bg-[#020602] relative border-t border-stone-900"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-24">
          <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
            {isNe ? 'अभियान विश्लेषण' : 'Expedition Analytics'}
          </span>
          <h2 className="text-5xl md:text-7xl font-heritage text-white mb-6">
            {isNe ? 'ट्रेल पदचिह्न' : 'Trail Footprints'}
          </h2>
          <div className="w-24 h-[1px] bg-stone-800 mx-auto"></div>
        </div>

        {/* Top Metric Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="bg-stone-900/30 border border-stone-800 p-10 rounded-sm text-center">
            <p className="text-stone-500 text-[10px] uppercase font-black tracking-widest mb-4">
              {isNe ? 'वार्षिक औसत पर्यटक' : 'Yearly Avg Visitors'}
            </p>
            <p className="text-6xl font-heritage text-white mb-2">
              <AnimatedCounter value={TREKKING_VISITOR_STATS.yearlyAverage} />
            </p>
            <p className="text-[#d97706] text-xs font-light">
              {isNe ? 'दिगो विकास आधार' : 'Sustainable Growth Baseline'}
            </p>
          </div>
          <div className="bg-stone-900/30 border border-stone-800 p-10 rounded-sm text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#10b981]/5 rounded-bl-full pointer-events-none"></div>
            <p className="text-stone-500 text-[10px] uppercase font-black tracking-widest mb-4">
              {isNe ? 'विकास सम्भावना' : 'Growth Potential'}
            </p>
            <p className="text-6xl font-heritage text-[#10b981] mb-2">
              <AnimatedCounter
                value={TREKKING_VISITOR_STATS.growthPotential}
                suffix="%"
              />
            </p>
            <p className="text-stone-400 text-xs font-light">
              {isNe
                ? 'प्रक्षेपित ५-वर्षीय क्षितिज'
                : 'Projected 5-Year Horizon'}
            </p>
          </div>
          <div className="bg-stone-900/30 border border-stone-800 p-10 rounded-sm text-center">
            <p className="text-stone-500 text-[10px] uppercase font-black tracking-widest mb-4">
              {isNe ? 'आर्थिक प्रभाव' : 'Economic Impact'}
            </p>
            <p className="text-6xl font-heritage text-white mb-2">
              {isNe ? '₹' : ''}
              {TREKKING_VISITOR_STATS.totalRevenueProjected}
            </p>
            <p className="text-[#d97706] text-xs font-light">
              {isNe
                ? 'किरात समुदायमा सीधा सहयोग'
                : 'Direct to Kirat Communities'}
            </p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          {/* Monthly Distribution Chart */}
          <div className="bg-stone-900/20 border border-stone-800 p-8 rounded-sm">
            <h3 className="text-xl font-heritage text-white mb-8 border-l-4 border-[#d97706] pl-6">
              {isNe ? 'मासिक पदयात्रा गतिविधि' : 'Monthly Trekking Activity'}
            </h3>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={TREKKING_VISITOR_STATS.monthly}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#1c1917"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    stroke="#44403c"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: '#78716c' }}
                  />
                  <YAxis
                    stroke="#44403c"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: '#78716c' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1c1917',
                      border: '1px solid #44403c',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: '#d97706' }}
                    cursor={{ fill: 'rgba(217, 119, 6, 0.05)' }}
                  />
                  <Bar
                    dataKey="count"
                    fill="#d97706"
                    radius={[4, 4, 0, 0]}
                    animationDuration={2000}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-stone-500 text-[10px] mt-6 italic text-center uppercase tracking-widest">
              {isNe
                ? 'वसन्त र शरद ऋतु आरोहणका लागि सबैभन्दा पवित्र समय हुन्।'
                : 'Spring and Autumn remain the most sacred windows for ascent.'}
            </p>
          </div>

          {/* Demographic Pie Chart */}
          <div className="bg-stone-900/20 border border-stone-800 p-8 rounded-sm">
            <h3 className="text-xl font-heritage text-white mb-8 border-l-4 border-[#10b981] pl-6">
              {isNe ? 'पर्यटक जनसांख्यिकी' : 'Visitor Demographics'}
            </h3>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={TREKKING_VISITOR_STATS.demographics.map((d) => ({
                      ...d,
                      name: isNe
                        ? d.name === 'Domestic'
                          ? 'आन्तरिक'
                          : d.name === 'International'
                            ? 'अन्तर्राष्ट्रिय'
                            : 'क्षेत्रीय'
                        : d.name,
                    }))}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                    animationDuration={2000}
                  >
                    {TREKKING_VISITOR_STATS.demographics.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1c1917',
                      border: '1px solid #44403c',
                      fontSize: '12px',
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    align="center"
                    iconType="circle"
                    formatter={(value) => (
                      <span className="text-stone-400 text-xs uppercase tracking-widest font-black ml-2">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center">
              <p className="text-stone-400 text-sm font-light">
                {isNe
                  ? 'आन्तरिक पर्यटनले मुन्धुम ट्रेलको प्रारम्भिक खोज चरणको नेतृत्व गर्दछ।'
                  : 'Domestic tourism leads the initial discovery phase of the Mundum Trail.'}
              </p>
            </div>
          </div>
        </div>

        {/* Tourism Map Visual Placeholder */}
        <div className="bg-stone-900/40 border border-stone-800 p-12 rounded-sm relative overflow-hidden">
          <div className="grid lg:grid-cols-2 items-center gap-16">
            <div>
              <h4 className="text-3xl font-heritage text-white mb-6">
                {isNe ? 'चासोको विश्वव्यापी नक्सा' : 'A Global Map of Interest'}
              </h4>
              <p className="text-stone-400 font-light leading-relaxed mb-8">
                {isNe
                  ? "युरोपेली आल्प्स, स्क्यान्डिनेभिया र पूर्वी एसियाबाट चासोको लहर देखा परेको छ, जहाँ पदयात्रीहरू किरात पहाडहरूको 'पवित्र' अनुभव खोजिरहेका छन्।"
                  : 'Data shows an emerging corridor of interest from the European Alps, Scandinavia, and East Asia, where hikers seek the "unplugged" and "sacred" experience of the Kirat ridges.'}
              </p>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-500 uppercase tracking-widest">
                    {isNe ? 'जिज्ञासा स्रोत: युरोप' : 'Inquiry Source: Europe'}
                  </span>
                  <span className="text-white font-heritage">28%</span>
                </div>
                <div className="w-full h-1 bg-stone-800">
                  <div
                    className="h-full bg-[#d97706]"
                    style={{ width: '28%' }}
                  ></div>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-500 uppercase tracking-widest">
                    {isNe
                      ? 'जिज्ञासा स्रोत: उत्तर अमेरिका'
                      : 'Inquiry Source: North America'}
                  </span>
                  <span className="text-white font-heritage">15%</span>
                </div>
                <div className="w-full h-1 bg-stone-800">
                  <div
                    className="h-full bg-[#d97706]"
                    style={{ width: '15%' }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="relative aspect-video bg-black/40 border border-stone-800 rounded-sm flex items-center justify-center p-8 group">
              <svg
                className="w-full h-full opacity-20 group-hover:opacity-40 transition-opacity duration-1000"
                viewBox="0 0 200 100"
              >
                <path
                  d="M 10 10 Q 50 80 90 20 T 180 50"
                  stroke="#d97706"
                  fill="none"
                  strokeWidth="0.5"
                />
                <circle
                  cx="90"
                  cy="20"
                  r="2"
                  fill="#d97706"
                  className="animate-ping"
                />
                <circle cx="10" cy="10" r="1" fill="#d97706" />
                <circle cx="180" cy="50" r="1.5" fill="#d97706" />
                <text
                  x="95"
                  y="25"
                  fill="#d97706"
                  fontSize="5"
                  className="font-heritage"
                >
                  SILICHUNG
                </text>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <span className="text-[#d97706] text-[8px] font-black uppercase tracking-[0.6em] mb-4">
                  {isNe ? 'गन्तव्य अन्तर्दृष्टि' : 'Destination Insight'}
                </span>
                <p className="text-white font-heritage text-xl">
                  "
                  {isNe
                    ? 'सचेत पदयात्रीका लागि अर्को ठूलो गन्तव्य।'
                    : 'The next great frontier for the conscious trekker.'}
                  "
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrekkingStats;

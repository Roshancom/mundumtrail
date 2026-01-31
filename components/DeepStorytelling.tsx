import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface DeepStorytellingProps {
  lang?: Language;
}

const DeepStorytelling: React.FC<DeepStorytellingProps> = ({ lang = 'en' }) => {
  const [activeStory, setActiveStory] = useState(0);
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  const stories = [
    {
      title: isNe ? 'आदिम बुन्ने' : 'The Primordial Weaver',
      subtitle: isNe
        ? 'तायामा र खियामाको कथा'
        : 'The Legend of Tayama & Khiyama',
      content: isNe
        ? 'शताब्दीयौं अघि, दिदीबहिनी तायामा र खियामा उच्च शिखरहरूबाट ओर्लिएका थिए। जेठी तायामाले मुन्धुम बुन्ने कला सिकाउनुभयो—धागोले मात्र होइन, शब्दले पनि। खियामाले माटोको रहस्य र फसलको गीत सिकाउनुभयो।'
        : 'Centuries ago, the sisters Tayama and Khiyama descended from the high peaks. Tayama, the elder, taught the art of weaving the Mundum—not just with thread, but with words. Khiyama taught the secrets of the soil and the songs of the harvest. On the Mundum Trail, every ridge is a thread in the cosmic tapestry they left behind.',
      image: '/images/gallery_11.jpg',
      symbol: isNe ? 'तन्नेरी' : 'The Loom',
    },
    {
      title: isNe ? 'धामीको मार्ग' : "The Shaman's Path",
      subtitle: isNe
        ? 'आकाश र पृथ्वीका अनुष्ठानहरू'
        : 'Rituals of the Sky and Earth',
      content: isNe
        ? "ट्रेल एक जीवित अनुष्ठान मार्ग हो। जब पूर्णिमा हुन्छ, नाक्छोङ (धामीहरू) यिनै चुचुराहरूमा हिंड्छन्, 'सिली'—पहाडको आत्मासँग संवाद गर्छन्। तिनीहरू 'साकेला' नृत्य गर्छन्, एउटा लयबद्ध प्रार्थना जहाँ पृथ्वीमा पाइलाहरूले आकाशमा रहेका पुर्खाहरूसँग संवाद गर्छन्।"
        : "The trail is a living ritual path. When the moon is full, the Nakchong (Shamans) walk these same ridges, communicating with the 'Silly'—the spirit of the mountains. They perform the 'Sakela' dance, a rhythmic prayer where footsteps on the earth communicate with the ancestors in the sky.",
      image: '/images/gallery_23.jpg',
      symbol: isNe ? 'चण्डी ढोल' : 'Chandi Drum',
    },
    {
      title: isNe ? 'सिलिचुङको मौनता' : "Silichung's Silence",
      subtitle: isNe ? 'पुर्खाहरूको सिंहासन' : 'The Throne of the Ancestors',
      content: isNe
        ? "४,१५५ मिटरमा, सिलिचुङ शिखर 'विजय' गर्ने गन्तव्य होइन। यो सुन्ने ठाउँ हो। किरात दर्शन अनुसार पहाड पुर्खाहरूको भौतिक मुकुट हो। शिखरमा उभिनु भनेको उनीहरूको दृष्टिमा हुनु हो।"
        : "At 4,155 meters, Silichung Peak is not a destination for 'conquering.' It is a place for listening. Kirat philosophy dictates that the mountain is the physical crown of the ancestors. To stand on the summit is to be held in their gaze. Silence here is considered the highest form of Mundum.",
      image: '/images/gallery_30.jpg',
      symbol: isNe ? 'पुर्खाको दृष्टि' : 'Ancestral Gaze',
    },
  ];

  const ritualSteps = [
    {
      name: isNe ? 'आह्वान' : 'Invocation',
      desc: isNe
        ? 'स्थानीय कोदोको रक्सी र अदुवाको धर्तीका आत्माहरूलाई अर्पण।'
        : 'Offering of local millet wine and ginger to the earth spirits.',
    },
    {
      name: isNe ? 'आरोहण' : 'Ascension',
      desc: isNe
        ? 'पुर्खाहरूको बसाइँसराइको झल्को दिन मौनतामा पदयात्रा।'
        : 'Walking the trail in silence to mirror the migration of ancestors.',
    },
    {
      name: isNe ? 'संवाद' : 'Communion',
      desc: isNe
        ? 'ताराहरू मुनि सामूहिक प्रार्थनाका लागि हंसपोखरीमा भेला।'
        : 'Gathering at Hanspokhari for communal prayers under the stars.',
    },
    {
      name: isNe ? 'पूजा' : 'Veneration',
      desc: isNe
        ? 'सुरक्षित यात्राको लागि उच्च भन्ज्याङहरूमा ढुङ्गाका मानेहरू राख्ने।'
        : 'Placing stone markers (Manes) at high passes for safe passage.',
    },
  ];

  return (
    <section
      id="storytelling"
      className="relative py-40 bg-stone-950 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-32">
          <span className="text-[#d97706] font-black mb-4 block tracking-[0.6em] uppercase text-[10px] animate-pulse">
            {isNe ? 'मौखिक शास्त्र' : 'The Oral Scripture'}
          </span>
          <h2 className="text-6xl md:text-8xl font-heritage text-white mb-8">
            {isNe ? 'मुन्धुमको आवाज' : 'Whispers of Mundum'}
          </h2>
          <div className="w-32 h-[1px] bg-[#d97706] mx-auto mb-12"></div>
          <p className="max-w-3xl mx-auto text-xl text-stone-400 font-light leading-relaxed italic">
            {isNe
              ? '"हामी हाम्रो इतिहास पुस्तकमा लेख्दैनौं। हामी यसलाई पहाडहरूमा हिंड्छौं, उपत्यकाहरूमा गाउँछौं र शिखरहरूमा देख्छौं।"'
              : '"We do not write our history in books. We walk it in the hills, sing it in the valleys, and see it in the peaks."'}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-40">
          <div className="space-y-4">
            {stories.map((story, i) => (
              <button
                key={i}
                onClick={() => setActiveStory(i)}
                className={`w-full text-left p-8 border transition-all duration-500 rounded-sm ${activeStory === i ? 'bg-[#d97706]/10 border-[#d97706] translate-x-4' : 'bg-stone-900/20 border-stone-800 hover:border-stone-700'}`}
              >
                <p
                  className={`text-[10px] font-black uppercase tracking-widest mb-1 ${activeStory === i ? 'text-[#d97706]' : 'text-stone-600'}`}
                >
                  0{i + 1} — {story.subtitle}
                </p>
                <h3
                  className={`text-2xl font-heritage ${activeStory === i ? 'text-white' : 'text-stone-500'}`}
                >
                  {story.title}
                </h3>
              </button>
            ))}
          </div>

          <div className="relative aspect-[4/5] bg-stone-900 border border-stone-800 overflow-hidden group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
              style={{ backgroundImage: `url(${stories[activeStory].image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>
            </div>

            <div className="absolute bottom-12 left-12 right-12 animate-fade-in-up">
              <p className="text-stone-300 font-light leading-relaxed italic mb-6">
                "{stories[activeStory].content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-8 h-[1px] bg-[#d97706]"></div>
                <span className="text-[#d97706] text-[10px] font-black uppercase tracking-widest">
                  {stories[activeStory].symbol}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-20">
          <div className="lg:col-span-1">
            <h4 className="text-3xl font-heritage text-white mb-8">
              {isNe ? 'पवित्र प्रतीकहरू' : 'Sacred Symbols'}
            </h4>
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="w-16 h-16 shrink-0 border border-[#d97706]/30 flex items-center justify-center text-[#d97706]">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h5 className="text-white font-heritage mb-2">
                    {isNe ? 'सौर्य आँखा' : 'The Solar Eye'}
                  </h5>
                  <p className="text-sm text-stone-500 font-light">
                    {isNe
                      ? 'बसाइँसराइको मार्गहरूको रेखदेख गर्ने, पुर्खाहरूको दिव्य चेतनाको प्रतिनिधित्व गर्ने।'
                      : 'Watching over the migration paths, representing the divine consciousness of the ancestors.'}
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-16 h-16 shrink-0 border border-[#d97706]/30 flex items-center justify-center text-[#d97706]">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                    />
                  </svg>
                </div>
                <div>
                  <h5 className="text-white font-heritage mb-2">
                    {isNe ? 'ढुङ्गाको स्तम्भ' : 'The Stone Pillar'}
                  </h5>
                  <p className="text-sm text-stone-500 font-light">
                    {isNe
                      ? 'शिखरहरूको आध्यात्मिक शक्तिलाई स्थिर राख्न उच्च भन्ज्याङहरूमा खडा गरिएको।'
                      : 'Erected at high mountain passes to anchor the spiritual energy of the ridges.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-stone-900/40 p-12 border border-stone-800 rounded-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <svg className="w-48 h-48" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
                <path
                  d="M50 5 L50 95 M5 50 L95 50"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </svg>
            </div>

            <h4 className="text-3xl font-heritage text-white mb-12">
              {isNe ? 'ट्रेलको अनुष्ठान चक्र' : 'Ritual Cycle of the Trail'}
            </h4>
            <div className="grid sm:grid-cols-2 gap-12">
              {ritualSteps.map((step, i) => (
                <div key={i} className="relative pl-12">
                  <div className="absolute left-0 top-1 text-4xl font-heritage text-[#d97706]/20">
                    0{i + 1}
                  </div>
                  <h5 className="text-white font-heritage text-xl mb-3 tracking-wide">
                    {step.name}
                  </h5>
                  <p className="text-stone-500 text-sm font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-12 border-t border-stone-800 flex flex-col sm:flex-row gap-8 items-center justify-between">
              <div className="text-center sm:text-left">
                <p className="text-[#d97706] text-[10px] font-black uppercase tracking-[0.4em] mb-2">
                  {isNe ? 'प्रकृतिको दर्शन' : 'Philosophy of Nature'}
                </p>
                <p className="text-white font-light max-w-sm">
                  "
                  {isNe
                    ? 'पहाड बाधा होइन। यो गन्तव्य, पूर्वज र शिक्षक हो।'
                    : 'The mountain is not an obstacle. It is the destination, the ancestor, and the teacher.'}
                  "
                </p>
              </div>
              <Link
                to="/guides"
                className="px-10 py-5 bg-[#d97706] text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-xl"
              >
                {isNe
                  ? 'आध्यात्मिक गाइड अनुरोध गर्नुहोस्'
                  : 'REQUEST SPIRITUAL GUIDE'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeepStorytelling;

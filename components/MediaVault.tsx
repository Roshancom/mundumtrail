import React, { useState } from 'react';
import { MEDIA_GALLERY, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface MediaVaultProps {
  lang?: Language;
}

const MediaVault: React.FC<MediaVaultProps> = ({ lang = 'en' }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'video' | 'photo'>('all');
  const [selectedMedia, setSelectedMedia] = useState<number | null>(null);
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  const filteredMedia =
    activeTab === 'all'
      ? MEDIA_GALLERY
      : MEDIA_GALLERY.filter((m) => m.type === activeTab);

  return (
    <section id="media" className="py-40 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-24">
          <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
            {isNe ? 'सिनेमेटिक अभिलेख' : 'Cinematic Archives'}
          </span>
          <h2 className="text-6xl md:text-8xl font-heritage text-white mb-8">
            {isNe ? 'मुन्धुम चालमा' : 'Mundum in Motion'}
          </h2>

          {/* Filter Tabs */}
          <div className="flex justify-center gap-8 mt-12">
            {[
              { id: 'all', label: isNe ? 'सबै' : 'All' },
              { id: 'video', label: isNe ? 'भिडियो' : 'Video' },
              { id: 'photo', label: isNe ? 'तस्विर' : 'Photo' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`text-[10px] font-black uppercase tracking-[0.3em] pb-4 border-b-2 transition-all ${activeTab === tab.id ? 'border-[#d97706] text-[#d97706]' : 'border-transparent text-stone-600 hover:text-stone-400'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMedia.map((media, idx) => (
            <div
              key={idx}
              className="group relative aspect-video md:aspect-[4/5] bg-stone-900 border border-stone-800 overflow-hidden cursor-pointer"
              onClick={() => setSelectedMedia(idx)}
            >
              <img
                src={media.thumbnail}
                alt={isNe ? media.titleNe : media.title}
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>

              {/* Overlay Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-[#d97706] text-white text-[8px] font-black uppercase tracking-widest">
                    {isNe
                      ? media.type === 'video'
                        ? 'भिडियो'
                        : 'तस्विर'
                      : media.type}
                  </span>
                  <span className="text-stone-300 text-[8px] font-black uppercase tracking-widest">
                    {isNe ? media.locationNe : media.location}
                  </span>
                </div>
                <h3 className="text-xl font-heritage text-white">
                  {isNe ? media.titleNe : media.title}
                </h3>
              </div>

              {/* Play Icon for Videos */}
              {media.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-white/10 backdrop-blur-sm group-hover:scale-125 group-hover:bg-[#d97706] group-hover:border-[#d97706] transition-all">
                    <svg
                      className="w-6 h-6 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Featured Documentary Section */}
        <div className="mt-40">
          <div className="relative aspect-video bg-stone-900 border border-stone-800 rounded-sm overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2071&auto=format&fit=crop"
              className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-[2000ms]"
              alt="Documentary"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
              <span className="text-[#d97706] text-[10px] font-black uppercase tracking-[0.6em] mb-6">
                {isNe ? 'मूल वृत्तचित्र' : 'Original Documentary'}
              </span>
              <h3 className="text-5xl md:text-8xl font-heritage text-white mb-8">
                {isNe ? 'प्राचीन पर्वतको आवाज' : 'Voices of the Ancient Ridge'}
              </h3>
              <p className="text-stone-400 font-light max-w-2xl mb-12 italic">
                {isNe
                  ? '"यो फिल्म केवल यात्रा होइन; यो किरात संस्कारको गहिराई र मुन्धुम ट्रेलको आत्माको खोजी हो।"'
                  : '"This film is more than a journey; it is an exploration of the depth of Kirat rituals and the soul of the Mundum Trail through the eyes of its guardians."'}
              </p>
              <Link to="/media" className="flex items-center gap-6 group/btn">
                <div className="w-20 h-20 rounded-full border border-[#d97706] flex items-center justify-center bg-[#d97706]/10 group-hover/btn:bg-[#d97706] transition-all shadow-2xl">
                  <svg
                    className="w-8 h-8 text-[#d97706] group-hover/btn:text-white ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-white font-heritage text-2xl group-hover/btn:text-[#d97706] transition-colors">
                    {isNe
                      ? 'पूरा फिल्म हेर्नुहोस् (२२ मि)'
                      : 'Watch Full Film (22m)'}
                  </p>
                  <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest">
                    {isNe ? 'सिनेमेटिक मोड' : 'Cinematic Mode'}
                  </p>
                </div>
              </Link>

              <div className="mt-12">
                <Link
                  to="/gallery"
                  className="text-[10px] text-[#d97706] font-black uppercase tracking-[0.4em] hover:text-white transition-colors border-b border-[#d97706]/30 pb-2"
                >
                  {isNe ? 'फोटो ग्यालरी हेर्नुहोस्' : 'EXPLORE PHOTO SANCTUARY'}{' '}
                  →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Media Lightbox Placeholder */}
        {selectedMedia !== null && (
          <div className="fixed inset-0 z-[100] bg-black bg-opacity-95 flex items-center justify-center p-8 md:p-24 overflow-y-auto">
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-8 right-8 text-white hover:text-[#d97706] transition-colors z-10"
            >
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="max-w-6xl w-full flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 aspect-video md:aspect-[4/3] bg-stone-900 border border-stone-800 rounded-sm overflow-hidden flex items-center justify-center">
                <img
                  src={MEDIA_GALLERY[selectedMedia].thumbnail}
                  className="w-full h-full object-contain"
                  alt="Selected Media"
                />
              </div>
              <div className="w-full md:w-1/3 text-left">
                <span className="text-[#d97706] text-[10px] font-black uppercase tracking-widest mb-4 block">
                  {isNe
                    ? MEDIA_GALLERY[selectedMedia].type === 'video'
                      ? 'भिडियो'
                      : 'तस्विर'
                    : MEDIA_GALLERY[selectedMedia].type}
                </span>
                <h4 className="text-3xl md:text-5xl font-heritage text-white mb-6 leading-tight">
                  {isNe
                    ? MEDIA_GALLERY[selectedMedia].titleNe
                    : MEDIA_GALLERY[selectedMedia].title}
                </h4>
                <p className="text-stone-500 font-light mb-8 italic">
                  {isNe
                    ? 'मुन्धुम ट्रेलको यो कैद गरिएको क्षणले पहाडी जीवनको विशिष्टतालाई झल्काउँछ।'
                    : 'This captured fragment of the Mundum Trail reflects the unique vibration of life in the high ridges of eastern Nepal.'}
                </p>
                <div className="space-y-4 pt-8 border-t border-stone-900">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="text-stone-600">
                      {isNe ? 'अवस्थिति' : 'Location'}
                    </span>
                    <span className="text-white">
                      {isNe
                        ? MEDIA_GALLERY[selectedMedia].locationNe
                        : MEDIA_GALLERY[selectedMedia].location}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="text-stone-600">
                      {isNe ? 'मिति' : 'Date Captured'}
                    </span>
                    <span className="text-white">
                      {isNe ? 'चैत्र २०८०' : 'March 2024'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MediaVault;

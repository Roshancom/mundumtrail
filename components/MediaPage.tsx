import React, { useState } from 'react';
import { MUNDUM_MEDIA, TRANSLATIONS } from '../constants';
import { Language, MediaType } from '../types';
import { Link } from 'react-router-dom';

interface MediaPageProps {
  lang: Language;
}

const MediaPage: React.FC<MediaPageProps> = ({ lang }) => {
  const [activeFilter, setActiveFilter] = useState<MediaType | 'all'>('all');
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  const filteredMedia =
    activeFilter === 'all'
      ? MUNDUM_MEDIA
      : MUNDUM_MEDIA.filter((item) => item.type === activeFilter);

  const featuredVideo = MUNDUM_MEDIA.find((m) => m.featured) || MUNDUM_MEDIA[0];

  const filterOptions: { id: MediaType | 'all'; label: string }[] = [
    { id: 'all', label: t.allVideos },
    { id: 'vlog', label: t.vlogs },
    { id: 'documentary', label: t.documentaries },
    { id: 'movie', label: t.movies },
    { id: 'short', label: t.shorts },
  ];

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-[#0a0f0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Back to Home */}
        <Link
          to="/"
          className="text-[10px] text-stone-500 font-black uppercase tracking-[0.4em] mb-12 inline-block hover:text-[#d97706] transition-all group"
        >
          <span className="inline-block transition-transform group-hover:-translate-x-1 mr-2">
            ←
          </span>
          {t.backToBaseCamp}
        </Link>

        {/* Hero Featured Video */}
        <div className="relative aspect-video lg:aspect-[21/9] w-full bg-stone-900 rounded-sm overflow-hidden mb-16 group cursor-pointer">
          <img
            src={featuredVideo.thumbnail}
            alt={isNe ? featuredVideo.titleNe : featuredVideo.title}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020602] via-[#020602]/20 to-transparent" />

          <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 right-4 md:right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-[#d97706] text-white text-[9px] font-black uppercase tracking-widest rounded-sm">
                  {isNe ? 'विशेष' : 'FEATURED'}
                </span>
                <span className="text-stone-400 text-[10px] md:text-xs font-medium tracking-wide">
                  {featuredVideo.duration} • {featuredVideo.type.toUpperCase()}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-heritage text-white mb-4 tracking-wider uppercase">
                {isNe ? featuredVideo.titleNe : featuredVideo.title}
              </h2>
              <p className="hidden sm:block text-stone-300 text-sm md:text-base font-light font-sans max-w-xl leading-relaxed">
                {isNe ? featuredVideo.descriptionNe : featuredVideo.description}
              </p>
            </div>
            <a
              href={featuredVideo.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-8 md:px-12 py-3 md:py-4 text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] hover:bg-[#d97706] hover:text-white transition-all whitespace-nowrap text-center"
            >
              {isNe ? 'अहिले हेर्नुहोस्' : 'WATCH NOW'}
            </a>
          </div>
        </div>

        {/* Title & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 border-b border-stone-900 pb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-heritage text-white mb-4 tracking-wider uppercase">
              {t.mediaTitle}
            </h1>
            <p className="text-stone-500 font-light max-w-xl">
              {t.mediaSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setActiveFilter(option.id)}
                className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-sm border ${
                  activeFilter === option.id
                    ? 'bg-[#d97706] border-[#d97706] text-white'
                    : 'bg-transparent border-stone-800 text-stone-500 hover:border-stone-600 hover:text-stone-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredMedia.map((video) => (
            <div
              key={video.id}
              className="group flex flex-col bg-stone-900/10 border border-stone-900/50 hover:border-[#d97706]/30 transition-all duration-300"
            >
              {/* Card Media */}
              <div className="relative aspect-video overflow-hidden cursor-pointer">
                <img
                  src={video.thumbnail}
                  alt={isNe ? video.titleNe : video.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#020602]/20 group-hover:bg-transparent transition-all duration-300" />
                <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 text-white text-[9px] font-bold tracking-widest border border-stone-800">
                  {video.duration}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-[#d97706] rounded-full flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
                    <svg
                      className="w-5 h-5 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.841z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="text-[9px] text-[#d97706] font-black uppercase tracking-[0.3em] mb-2">
                  {video.type}
                </div>
                <h3 className="text-xl font-heritage text-white mb-4 tracking-wide group-hover:text-[#d97706] transition-colors leading-tight">
                  {isNe ? video.titleNe : video.title}
                </h3>

                {/* Creator Credit Section */}
                <div className="mt-auto pt-6 border-t border-stone-900 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={video.creator.avatar}
                      alt={video.creator.name}
                      className="w-8 h-8 rounded-full border border-stone-800 object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="text-[8px] text-stone-600 font-bold uppercase tracking-widest">
                        {t.createdBy}
                      </span>
                      <span className="text-[10px] text-stone-300 font-black tracking-wide uppercase">
                        {video.creator.name}
                      </span>
                    </div>
                  </div>
                  <a
                    href={video.creator.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[9px] text-[#d97706] font-black tracking-[0.2em] border-b border-[#d97706]/0 hover:border-[#d97706] transition-all"
                  >
                    {t.visitChannel} →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MediaPage;

import React, { useState } from 'react';
import { GALLERY_IMAGES, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface GalleryPageProps {
  lang: Language;
}

const GalleryPage: React.FC<GalleryPageProps> = ({ lang }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  const filters = ['all', 'landscapes', 'culture', 'people', 'wildlife'];

  const filteredImages =
    activeFilter === 'all'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeFilter);

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-[#0a0f0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 px-4">
          <div className="max-w-2xl">
            <Link
              to="/"
              className="text-[10px] text-stone-500 font-black uppercase tracking-[0.4em] mb-12 inline-block hover:text-[#d97706] transition-all group"
            >
              <span className="inline-block transition-transform group-hover:-translate-x-1 mr-2">
                ←
              </span>
              {t.backToBaseCamp}
            </Link>
            <h1 className="text-4xl sm:text-7xl font-heritage text-white mb-6 tracking-tight uppercase leading-none">
              {t.galleryTitle}
            </h1>
            <p className="text-stone-400 font-light text-base md:text-lg max-w-xl leading-relaxed">
              {t.gallerySub}
            </p>
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-full border ${
                  activeFilter === filter
                    ? 'bg-[#d97706] border-[#d97706] text-white shadow-lg shadow-[#d97706]/20'
                    : 'bg-white/5 border-white/10 text-stone-500 hover:border-white/20 hover:text-white'
                }`}
              >
                {isNe
                  ? t[filter as keyof typeof t] || filter
                  : filter.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 px-4">
          {filteredImages.map((img, index) => (
            <div
              key={index}
              className="relative group overflow-hidden bg-stone-900 rounded-sm cursor-zoom-in break-inside-avoid"
              onClick={() => setSelectedImage(img.url)}
            >
              <img
                src={img.url}
                alt={isNe ? img.captionNe : img.caption}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <span className="text-[9px] text-[#d97706] font-black uppercase tracking-[0.3em] mb-2 scale-90 translate-y-4 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-500">
                  {img.category}
                </span>
                <h3 className="text-white text-lg font-heritage tracking-wide translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                  {isNe ? img.captionNe : img.caption}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <img
              src={selectedImage}
              className="max-w-full max-h-full object-contain shadow-2xl animate-fade-in"
            />
          </div>
        )}

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-stone-600 font-heritage text-2xl uppercase tracking-widest">
              No images found in this category
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;

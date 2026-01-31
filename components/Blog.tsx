import React, { useState } from 'react';
import { BLOG_POSTS, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface BlogProps {
  lang?: Language;
}

const Blog: React.FC<BlogProps> = ({ lang = 'en' }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <section id="blog" className="py-40 bg-[#020602]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
              {isNe ? 'ताजा अद्यावधिकहरू' : 'Latest Updates'}
            </span>
            <h2 className="text-5xl md:text-7xl font-heritage text-white mb-6">
              {isNe ? 'ट्रेल समाचार' : 'Trail Journals'}
            </h2>
            <p className="text-stone-500 font-light leading-relaxed">
              {isNe
                ? 'मुन्धुम ट्रेलबाट नयाँ कथाहरू, संरक्षण प्रयासहरू र पदयात्रा सल्लाहहरू। पहाडी जीवनको गहिराइमा डुब्नुहोस्।'
                : 'New stories, conservation efforts, and trekking advice from the Mundum Trail. Dive deeper into the life of the high ridges.'}
            </p>
          </div>
          <Link
            to="/journals"
            className="px-10 py-5 border border-stone-800 text-[10px] font-black uppercase tracking-[0.3em] text-stone-400 hover:border-[#d97706] hover:text-[#d97706] transition-all"
          >
            {isNe ? 'सबै लेखहरू हेर्नुहोस्' : 'VIEW ALL JOURNALS'}
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post, i) => (
            <div
              key={i}
              className="group relative flex flex-col md:flex-row gap-8 p-8 border border-stone-900 bg-stone-950/40 hover:border-stone-800 transition-all duration-500 rounded-sm"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Image Container */}
              <div className="md:w-1/3 aspect-square overflow-hidden rounded-sm bg-stone-900 border border-stone-800 grayscale group-hover:grayscale-0 transition-all duration-1000">
                <img
                  src={post.image}
                  alt={isNe ? post.titleNe : post.title}
                  className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000"
                />
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col py-2">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[#d97706] text-[9px] font-black uppercase tracking-widest">
                    {isNe ? post.categoryNe : post.category}
                  </span>
                  <span className="text-stone-700 text-[9px] font-black uppercase tracking-widest">
                    {isNe ? post.dateNe : post.date}
                  </span>
                </div>

                <h3 className="text-2xl font-heritage text-white mb-4 group-hover:text-[#d97706] transition-colors leading-tight">
                  {isNe ? post.titleNe : post.title}
                </h3>

                <p className="text-stone-500 text-sm font-light leading-relaxed mb-8 flex-1">
                  {isNe ? post.excerptNe : post.excerpt}
                </p>

                <div className="flex justify-between items-center pt-6 border-t border-stone-900/50">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-stone-800 overflow-hidden">
                      <img
                        src={`https://ui-avatars.com/api/?name=${post.author}&background=0D0D0D&color=d97706`}
                        alt={post.author}
                      />
                    </div>
                    <span className="text-stone-600 text-[10px] font-black uppercase tracking-widest">
                      {isNe ? post.authorNe : post.author}
                    </span>
                  </div>
                  <button className="text-[10px] font-black uppercase tracking-widest text-[#d97706] opacity-0 group-hover:opacity-100 transition-opacity">
                    {isNe ? 'थप पढ्नुहोस्' : 'READ MORE'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter / Feature Callout */}
        <div className="mt-32 p-12 md:p-20 bg-stone-900/10 border border-stone-800 rounded-sm flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full border border-[#d97706]/30 flex items-center justify-center text-[#d97706] mb-8">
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
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="text-3xl font-heritage text-white mb-6 uppercase tracking-widest">
            {isNe ? 'पर्वतमालाको साउती' : 'Whispers of the Ridge'}
          </h3>
          <p className="text-stone-500 font-light max-w-xl mb-12">
            {isNe
              ? 'हाम्रो समाचार पत्रमा दर्ता गर्नुहोस् र मुन्धुम संस्कृति, नयाँ ट्रेल परिवर्तनहरू र दिगो पर्यटनका कथाहरू प्राप्त गर्नुहोस्।'
              : 'Subscribe to our newsletter to receive cultural deep-dives, trail alerts, and human-interest stories from the heart of Kirat land.'}
          </p>
          <form
            className="flex flex-col sm:flex-row gap-4 w-full max-w-md"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder={isNe ? 'तपाईंको इमेल...' : 'Your email address...'}
              className="flex-1 bg-black border border-stone-800 px-6 py-4 text-white text-sm focus:outline-none focus:border-[#d97706]"
            />
            <button className="bg-[#d97706] text-white px-8 py-4 font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              {isNe ? 'दर्ता गर्नुहोस्' : 'SUBSCRIBE'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Blog;

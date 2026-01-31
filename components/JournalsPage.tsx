import React, { useState } from 'react';
import { BLOG_POSTS, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface JournalsPageProps {
  lang: Language;
}

const JournalsPage: React.FC<JournalsPageProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  const categories = [
    'All',
    'Culture',
    'Nature',
    'Conservation',
    'History',
    'Festival',
  ];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch =
      (isNe ? post.titleNe : post.title)
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      (isNe ? post.excerptNe : post.excerpt)
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = BLOG_POSTS[0];
  const remainingPosts = filteredPosts.filter(
    (p) =>
      p.id !==
      (activeCategory === 'All' && searchQuery === '' ? featuredPost.id : null)
  );

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-[#050805] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="mb-20">
          <Link
            to="/"
            className="text-[10px] text-stone-500 font-black uppercase tracking-[0.4em] mb-12 inline-block hover:text-[#d97706] transition-all group"
          >
            <span className="inline-block transition-transform group-hover:-translate-x-1 mr-2">
              ←
            </span>
            {t.backToBaseCamp}
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-8xl font-heritage text-white mb-8 tracking-tight uppercase leading-none">
                {t.journalTitle}
              </h1>
              <p className="text-stone-400 font-light text-xl max-w-xl leading-relaxed italic">
                {t.journalSub}
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isNe ? 'खोज्नुहोस्...' : 'Search journals...'}
                className="w-full bg-stone-900/50 border border-stone-800 px-6 py-4 rounded-sm text-white focus:outline-none focus:border-[#d97706] transition-all"
              />
              <svg
                className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 mb-20 border-b border-stone-900 pb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-full border ${
                activeCategory === cat
                  ? 'bg-[#d97706] border-[#d97706] text-white shadow-xl shadow-[#d97706]/20'
                  : 'bg-stone-900/30 border-stone-800 text-stone-500 hover:text-white hover:border-stone-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post - Only show if no search and no filter or All category */}
        {activeCategory === 'All' && searchQuery === '' && (
          <div className="mb-24 group">
            <div className="relative aspect-[21/9] overflow-hidden rounded-sm bg-stone-900 border border-stone-800 mb-10">
              <img
                src={featuredPost.image}
                alt={isNe ? featuredPost.titleNe : featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-12 left-12 right-12">
                <span className="text-[#d97706] text-[10px] font-black uppercase tracking-[0.4em] mb-6 block">
                  {isNe ? featuredPost.categoryNe : featuredPost.category}
                </span>
                <h2 className="text-4xl md:text-6xl font-heritage text-white mb-6 max-w-4xl leading-tight">
                  {isNe ? featuredPost.titleNe : featuredPost.title}
                </h2>
                <p className="text-stone-300 text-lg font-light max-w-2xl mb-8 line-clamp-2">
                  {isNe ? featuredPost.excerptNe : featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-6">
                  <span className="text-stone-500 text-[10px] font-black uppercase tracking-widest">
                    {isNe ? featuredPost.dateNe : featuredPost.date}
                  </span>
                  <div className="w-12 h-[1px] bg-stone-800"></div>
                  <button className="text-white text-[10px] font-black uppercase tracking-[0.3em] hover:text-[#d97706] transition-all">
                    {isNe ? 'थप पढ्नुहोस्' : 'READ FEATURED STORY'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Grid Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {remainingPosts.map((post) => (
            <div key={post.id} className="group flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-900 border border-stone-800 mb-8">
                <img
                  src={post.image}
                  alt={isNe ? post.titleNe : post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500"></div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className="text-[#d97706] text-[9px] font-black uppercase tracking-widest">
                  {isNe ? post.categoryNe : post.category}
                </span>
                <span className="text-stone-600 text-[9px] font-black uppercase tracking-widest">
                  {isNe ? post.dateNe : post.date}
                </span>
              </div>

              <h3 className="text-2xl font-heritage text-white mb-4 group-hover:text-[#d97706] transition-colors leading-tight">
                {isNe ? post.titleNe : post.title}
              </h3>

              <p className="text-stone-500 text-sm font-light leading-relaxed mb-8 line-clamp-3">
                {isNe ? post.excerptNe : post.excerpt}
              </p>

              <div className="mt-auto pt-6 border-t border-stone-900 flex justify-between items-center">
                <span className="text-stone-700 text-[9px] font-black uppercase tracking-widest">
                  {isNe ? post.authorNe : post.author}
                </span>
                <button className="text-[10px] font-black uppercase tracking-widest text-white hover:text-[#d97706] transition-colors">
                  {isNe ? 'पढ्नुहोस्' : 'READ POST'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-stone-600 font-heritage text-3xl uppercase tracking-widest">
              {isNe ? 'कुनै लेख फेला परेन' : 'No journals found'}
            </p>
          </div>
        )}

        {/* Newsletter Section */}
        <div className="mt-40 p-12 md:p-32 bg-stone-900/10 border border-stone-800 rounded-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-20 opacity-5 group-hover:opacity-10 transition-opacity duration-1000">
            <svg className="w-96 h-96" viewBox="0 0 100 100">
              <path
                d="M50 5 L50 95 M5 50 L95 50"
                stroke="currentColor"
                strokeWidth="0.5"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="0.5"
                fill="none"
              />
            </svg>
          </div>

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <span className="text-[#d97706] font-black mb-6 block tracking-[0.6em] uppercase text-[10px]">
              {isNe ? 'हाम्रो समुदायमा सामेल हुनुहोस्' : 'Join our community'}
            </span>
            <h2 className="text-4xl md:text-6xl font-heritage text-white mb-10">
              {isNe ? 'पर्वतमालाको साउती' : 'Whispers of the Ridge'}
            </h2>
            <p className="text-stone-400 font-light text-lg mb-12 leading-relaxed">
              {isNe
                ? 'मुन्धुम संस्कृति, संरक्षण र नयाँ पदयात्रा मार्गहरूको बारेमा गहिरो कथाहरू प्राप्त गर्नुहोस्।'
                : 'Receive seasonal stories, cultural deep-dives, and conservation alerts directly from the Mundum Trail ridge.'}
            </p>
            <form
              className="flex flex-col sm:flex-row gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder={isNe ? 'तपाईंको इमेल...' : 'Your email address...'}
                className="flex-1 bg-black/50 border border-stone-800 px-8 py-5 text-white focus:outline-none focus:border-[#d97706] transition-all"
              />
              <button className="bg-[#d97706] text-white px-12 py-5 font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                {isNe ? 'दर्ता गर्नुहोस्' : 'SUBSCRIBE'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalsPage;

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Standard routing
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import AmbientAudio from './AmbientAudio';

const NepalDateTime: React.FC<{ lang: Language }> = ({ lang }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nepalDateTime = time.toLocaleString(lang === 'ne' ? 'ne-NP' : 'en-US', {
    timeZone: 'Asia/Kathmandu',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <span className="text-[9px] font-black text-stone-400 tracking-[0.2em] tabular-nums uppercase">
      {lang === 'ne' ? 'नेपाल:' : 'Nepal:'} {nepalDateTime}
    </span>
  );
};

interface MainLayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (lang: Language) => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, lang, setLang }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const winScroll = document.documentElement.scrollTop;
          const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
          const scrolled = (winScroll / height) * 100;
          setScrollProgress(scrolled);
          document.documentElement.style.setProperty(
            '--scroll-percent',
            `${scrolled}%`
          );

          // Logic for Hide on Scroll Down, Show on Scroll Up
          if (winScroll > lastScrollY && winScroll > 100) {
            setIsNavVisible(false);
            setIsMenuOpen(false); // Close mobile menu if scrolling down
          } else {
            setIsNavVisible(true);
          }
          setLastScrollY(winScroll);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Update scroll to top on route change or when hash is cleared (returning to home/logo)
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: t.origin, href: '/#introduction', type: 'anchor' },
    { name: t.journey, href: '/#journey', type: 'anchor' },
    {
      name: isNe ? 'ट्रेल विवरण' : 'Trail Details',
      href: '/details',
      type: 'link',
    },
    { name: isNe ? 'उत्पादनहरू' : 'Products', href: '/products', type: 'link' },
    { name: isNe ? 'गाइडहरू' : 'Guides', href: '/guides', type: 'link' },
  ];

  const exploreLinks = [
    { name: isNe ? 'मिडिया' : t.media, href: '/media', type: 'link' },
    { name: isNe ? 'दृश्य मन्दिर' : 'Gallery', href: '/gallery', type: 'link' },
    { name: isNe ? 'आश्रय' : 'Stay', href: '/stay', type: 'link' },
    { name: isNe ? 'प्रकृति' : 'Nature', href: '/nature', type: 'link' },
    { name: isNe ? 'अनुमति' : 'Permits', href: '/permits', type: 'link' },
    { name: t.blog, href: '/#blog', type: 'anchor' },
    { name: t.askElder, href: '/#ai-guide', type: 'anchor' },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: { href: string; type: string }
  ) => {
    if (link.type === 'anchor' && location.pathname === '/') {
      e.preventDefault();
      const id = link.href.split('#')[1];
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen relative selection:bg-[#d97706]/30 bg-[#020602]">
      {/* Top Horizontal Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-[120] bg-white/5 pointer-events-none overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#d97706] via-[#fbbf24] to-[#d97706] shadow-[0_0_20px_rgba(217,119,6,0.6)] origin-left will-change-transform"
          style={{
            transform: `scaleX(${scrollProgress / 100})`,
            transition: 'transform 0.15s cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
        </div>
      </div>

      {/* Persistent Vertical Trail Path */}
      <div className="fixed top-0 right-[4%] w-[2px] h-full z-40 hidden lg:block pointer-events-none">
        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-[1px]" />
        <div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#78350f] via-[#d97706] to-[#fde68a] origin-top will-change-transform shadow-[0_0_15px_rgba(217,119,6,0.4)]"
          style={{
            transform: `scaleY(${scrollProgress / 100})`,
            transition: 'transform 0.15s cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        />
        <div
          className="absolute left-1/2 -translate-x-1/5 will-change-transform"
          style={{
            top: `${scrollProgress}%`,
            transition: 'top 0.15s cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        >
          <div className="relative w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-[#020602] border-2 border-[#d97706] rounded-full shadow-[0_0_10px_#d97706]">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-start gap-1">
              <span className="text-[7px] text-stone-500 font-black uppercase tracking-[0.3em] leading-none">
                {isNe ? 'अभियान' : 'expedition'}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-heritage text-white leading-none">
                  {Math.round(scrollProgress)}
                </span>
                <span className="text-[8px] text-[#d97706] font-bold">%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Bar for utility info (Time/Weather/Status) - CONSTANT */}
      <div className="fixed top-0 w-full h-8 z-[110] bg-[#020602] border-b border-stone-900/30 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-6 flex justify-between items-center">
          <div className="flex gap-4">
            <span className="text-[7px] text-stone-600 font-black uppercase tracking-[0.2em]">
              {isNe ? 'अभियान स्थिति: सक्रिय' : 'Expedition Status: Active'}
            </span>
            <div className="w-[1px] h-2 bg-stone-900"></div>
            <span className="text-[7px] text-stone-600 font-black uppercase tracking-[0.2em] hidden sm:block">
              {isNe ? 'मौसम: सफा' : 'Ridge Conditions: Clear'}
            </span>
          </div>
          <NepalDateTime lang={lang} />
        </div>
      </div>

      {/* Navigation - RECTIVE */}
      <nav
        className={`fixed w-full z-[100] bg-[#020602]/80 backdrop-blur-md border-b border-stone-900/50 transition-all duration-500 ease-in-out ${isNavVisible ? 'top-8 opacity-100' : '-top-20 opacity-0'}`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-xl md:text-2xl font-heritage font-bold text-[#d97706] tracking-widest"
          >
            MUNDUM
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex gap-6 xl:gap-8 text-[10px] uppercase tracking-[0.4em] text-stone-500 font-black items-center">
            {navLinks.map((link) =>
              link.type === 'link' ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`hover:text-[#d97706] transition-colors whitespace-nowrap ${location.pathname === link.href ? 'text-[#d97706]' : ''}`}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="hover:text-[#d97706] transition-colors whitespace-nowrap"
                >
                  {link.name}
                </a>
              )
            )}

            {/* Dropdown for Explore */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-[#d97706] transition-colors whitespace-nowrap uppercase tracking-[0.4em]">
                {isNe ? 'अन्वेषण' : 'EXPLORE'}
                <svg
                  className="w-3 h-3 group-hover:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 12l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-4 w-48 bg-[#020602] border border-stone-900/50 backdrop-blur-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[110] py-4">
                {exploreLinks.map((link) =>
                  link.type === 'link' ? (
                    <Link
                      key={link.name}
                      to={link.href}
                      className="block px-6 py-3 text-stone-500 hover:text-[#d97706] hover:bg-white/5 transition-all text-[9px] uppercase tracking-[0.2em]"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link)}
                      className="block px-6 py-3 text-stone-500 hover:text-[#d97706] hover:bg-white/5 transition-all text-[9px] uppercase tracking-[0.2em]"
                    >
                      {link.name}
                    </a>
                  )
                )}
              </div>
            </div>

            {/* Language Switcher */}
            <div className="flex gap-2 border-l border-stone-800 pl-6 h-4 items-center">
              <button
                onClick={() => setLang('en')}
                className={`hover:text-white transition-colors ${lang === 'en' ? 'text-[#d97706]' : ''}`}
              >
                EN
              </button>
              <span className="text-stone-800">/</span>
              <button
                onClick={() => setLang('ne')}
                className={`hover:text-white transition-colors ${lang === 'ne' ? 'text-[#d97706]' : ''}`}
              >
                NE
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/inquire"
              className="hidden sm:block bg-[#d97706]/10 border border-[#d97706]/30 px-6 py-2 text-[10px] font-black rounded-sm text-[#d97706] hover:bg-[#d97706] hover:text-white transition-all tracking-[0.2em]"
            >
              {lang === 'en' ? 'INQUIRE NOW' : 'सोधपुछ गर्नुहोस्'}
            </Link>

            <button
              className="lg:hidden text-stone-400 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMenuOpen
                      ? 'M6 18L18 6M6 6l12 12'
                      : 'M4 6h16M4 12h16M4 18h16'
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`lg:hidden absolute w-full bg-[#020602] border-b border-stone-800 transition-all duration-500 overflow-hidden ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="flex flex-col p-8 gap-6 text-center">
            {[...navLinks, ...exploreLinks].map((link) =>
              link.type === 'link' ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-black hover:text-[#d97706]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-black hover:text-[#d97706]"
                >
                  {link.name}
                </a>
              )
            )}
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => {
                  setLang('en');
                  setIsMenuOpen(false);
                }}
                className={`text-[10px] font-black ${lang === 'en' ? 'text-[#d97706]' : 'text-stone-500'}`}
              >
                ENGLISH
              </button>
              <button
                onClick={() => {
                  setLang('ne');
                  setIsMenuOpen(false);
                }}
                className={`text-[10px] font-black ${lang === 'ne' ? 'text-[#d97706]' : 'text-stone-500'}`}
              >
                NEPALI
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-8">{children}</main>

      <footer className="py-24 md:py-40 bg-[#020602] border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-3xl md:text-4xl font-heritage text-white mb-12 tracking-[0.4em]">
            MUNDUM
          </h3>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-24">
            {[
              { name: isNe ? 'मार्गहरू' : 'Routes', href: '/details' },
              { name: isNe ? 'अनुमतिपत्र' : 'Permits', href: '/permits' },
              { name: isNe ? 'गाइडहरू' : 'Guides', href: '/guides' },
              { name: isNe ? 'आश्रय' : 'Stay', href: '/stay' },
              { name: isNe ? 'प्रकृति' : 'Nature', href: '/nature' },
              { name: isNe ? 'ग्यालेरी' : 'Gallery', href: '/gallery' },
            ].map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-stone-600 hover:text-[#d97706] text-[10px] font-black uppercase tracking-[0.3em] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-stone-800 text-[9px] font-black uppercase tracking-[0.8em]">
            <div className="hidden md:block w-20 h-[1px] bg-stone-900"></div>
            {isNe
              ? 'पवित्र यात्रा • प्राचीन कालदेखि'
              : 'SACRED JOURNEY • SINCE ANCIENT TIMES'}
            <div className="hidden md:block w-20 h-[1px] bg-stone-900"></div>
          </div>
        </div>
      </footer>

      <AmbientAudio />
    </div>
  );
};

export default MainLayout;

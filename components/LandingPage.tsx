import React from 'react';
import Hero from './Hero';
import Introduction from './Introduction';
import InteractiveJourney from './InteractiveJourney';
import MountainShowcase from './MountainShowcase';
import DeepStorytelling from './DeepStorytelling';
import MediaVault from './MediaVault';
import LocalEconomy from './LocalEconomy';
import Blog from './Blog';
import TrekkingStats from './TrekkingStats';
import TrailInfo from './TrailInfo';
import ElevationProfile from './ElevationProfile';
import GeminiExplorer from './GeminiExplorer';
import GuideSection from './GuideSection';
import { Language } from '../types';

interface LandingPageProps {
  lang: Language;
}

const LandingPage: React.FC<LandingPageProps> = ({ lang }) => {
  return (
    <>
      <Hero lang={lang} />
      <Introduction lang={lang} />
      <InteractiveJourney lang={lang} />
      <MountainShowcase lang={lang} />
      <DeepStorytelling lang={lang} />
      <MediaVault lang={lang} />
      <LocalEconomy lang={lang} />
      <Blog lang={lang} />
      <GuideSection lang={lang} />
      <TrekkingStats lang={lang} />
      <TrailInfo lang={lang} />
      <section className="py-24 bg-[#020602]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-heritage text-white mb-10 text-center uppercase tracking-widest">
            {lang === 'ne' ? 'उचाइ प्रोफाइल' : 'Elevation Profile'}
          </h2>
          <ElevationProfile lang={lang} />
        </div>
      </section>
      <GeminiExplorer lang={lang} />
    </>
  );
};

export default LandingPage;

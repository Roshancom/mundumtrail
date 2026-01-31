import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import LandingPage from './components/LandingPage';
import ProductPage from './components/ProductPage';
import TrailDetailsPage from './components/TrailDetailsPage';
import GuidesPage from './components/GuidesPage';
import MediaPage from './components/MediaPage';
import GalleryPage from './components/GalleryPage';
import PermitsPage from './components/PermitsPage';
import InquiryPage from './components/InquiryPage';
import StayPage from './components/StayPage';
import StayDetailPage from './components/StayDetailPage';
import BiodiversityPage from './components/BiodiversityPage';
import JournalsPage from './components/JournalsPage';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');

  return (
    <Router>
      <MainLayout lang={lang} setLang={setLang}>
        <Routes>
          <Route path="/" element={<LandingPage lang={lang} />} />
          <Route path="/products" element={<ProductPage lang={lang} />} />
          <Route path="/details" element={<TrailDetailsPage lang={lang} />} />
          <Route path="/guides" element={<GuidesPage lang={lang} />} />
          <Route path="/media" element={<MediaPage lang={lang} />} />
          <Route path="/gallery" element={<GalleryPage lang={lang} />} />
          <Route path="/permits" element={<PermitsPage lang={lang} />} />
          <Route path="/inquire" element={<InquiryPage lang={lang} />} />
          <Route path="/stay" element={<StayPage lang={lang} />} />
          <Route path="/stay/:id" element={<StayDetailPage lang={lang} />} />
          <Route path="/nature" element={<BiodiversityPage lang={lang} />} />
          <Route path="/journals" element={<JournalsPage lang={lang} />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default App;

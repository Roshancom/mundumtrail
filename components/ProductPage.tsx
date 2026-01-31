import React from 'react';
import { LOCAL_PRODUCTS, TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Link } from 'react-router-dom';

interface ProductPageProps {
  lang?: Language;
}

const ProductPage: React.FC<ProductPageProps> = ({ lang = 'en' }) => {
  const t = TRANSLATIONS[lang];
  const isNe = lang === 'ne';

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-[#020602]">
      <div className="max-w-7xl mx-auto px-6">
        <Link
          to="/"
          className="text-[10px] text-stone-500 font-black uppercase tracking-[0.4em] mb-12 inline-block hover:text-[#d97706] transition-all group"
        >
          <span className="inline-block transition-transform group-hover:-translate-x-1 mr-2">
            ←
          </span>
          {t.backToBaseCamp}
        </Link>
        <div className="text-center mb-24">
          <span className="text-[#d97706] font-black mb-4 block tracking-[0.5em] uppercase text-[10px]">
            {t.mountainProsperity}
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-heritage text-white mb-8">
            {t.sustainingRidge}
          </h1>
          <p className="text-stone-500 font-light max-w-3xl mx-auto leading-relaxed text-lg">
            {isNe
              ? 'मुन्धुम ट्रेलको प्रत्येक उत्पादनमा किरात उच्च भूमिको सार हुन्छ। हाम्रो बजारले तपाईंलाई सीधा स्थानीय कालिगढहरू, बुनकरहरू र कृषकहरूसँग जोड्दछ।'
              : 'Every product from the Mundum Trail carries the essence of the Kirat highlands. Our marketplace connects you directly with local artisans, weavers, and farmers, ensuring that the ancient traditions of the ridge continue to thrive.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {LOCAL_PRODUCTS.map((product, i) => (
            <div
              key={i}
              className="group bg-stone-900/10 border border-stone-800/50 hover:border-[#d97706]/30 transition-all duration-500 rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img
                  src={product.image}
                  alt={isNe ? product.nameNe : product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                />
              </div>
              <div className="p-10 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[#d97706] text-[10px] font-black uppercase tracking-[0.3em] mb-2 block">
                      {isNe ? product.categoryNe : product.category}
                    </span>
                    <h2 className="text-3xl font-heritage text-white group-hover:text-[#d97706] transition-colors">
                      {isNe ? product.nameNe : product.name}
                    </h2>
                  </div>
                </div>
                <p className="text-stone-400 font-light leading-relaxed mb-8 italic">
                  "{isNe ? product.descriptionNe : product.description}"
                </p>
                <div className="mt-auto pt-8 border-t border-stone-800/50 flex flex-col gap-6">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-stone-500">
                    <span>
                      {isNe ? 'स्रोत: भोजपुर' : 'Source: Bhojpur Highlands'}
                    </span>
                    <span className="text-[#d97706]">
                      {isNe ? 'उपलब्ध छ' : 'In Stock'}
                    </span>
                  </div>
                  <Link
                    to="/inquire"
                    className="w-full py-4 bg-[#d97706]/10 border border-[#d97706]/40 text-[#d97706] text-[10px] font-black uppercase tracking-[0.4em] hover:bg-[#d97706] hover:text-white transition-all text-center"
                  >
                    {isNe ? 'खरीद सोधपुछ' : 'PURCHASE ENQUIRY'}
                  </Link>
                </div>
              </div>
            </div>
          ))}

          <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-stone-800 text-center rounded-sm">
            <div className="w-16 h-16 rounded-full bg-stone-900 flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-stone-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </div>
            <h3 className="text-stone-400 font-heritage text-xl mb-2">
              {isNe ? 'चाडै थप उत्पादनहरू' : 'More Coming Soon'}
            </h3>
            <p className="text-stone-600 text-[10px] uppercase tracking-widest font-black">
              {isNe ? 'धेरै गाउँहरू जोड्दै' : 'Connecting more villages'}
            </p>
          </div>
        </div>

        {/* Impact Section */}
        <div className="mt-32 p-12 md:p-20 bg-stone-900/10 border border-stone-800 rounded-sm">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heritage text-white mb-8">
                {isNe ? 'व्यापारको नैतिकता' : 'The Ethics of Trade'}
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: isNe ? 'सीधा कालिगढबाट' : 'Direct to Artisan',
                    desc: isNe
                      ? 'हामी बिचौलिया हटाउँछौं, जसले ९०% मूल्य गाउँका उत्पादकसम्म पुग्ने कुरा सुनिश्चित गर्दछ।'
                      : 'We eliminate middle-men, ensuring 90% of the value reaches the producer in the village.',
                  },
                  {
                    title: isNe ? 'संरक्षित सम्पदा' : 'Preserved Heritage',
                    desc: isNe
                      ? 'प्रत्येक सामग्री पुर्खाहरूको प्रविधि प्रयोग गरेर बनाइएको छ जुन पुस्तादेखि चलिआएको छ।'
                      : 'Each item is crafted using ancestral techniques that have been passed down for generations.',
                  },
                  {
                    title: isNe ? 'दिगो फसल' : 'Sustainable Harvests',
                    desc: isNe
                      ? 'रुद्राक्ष र जडीबुटीहरू प्राचीन चन्द्र चक्र अनुसार काटिन्छन्।'
                      : 'Materials like Rudraksha and herbs are harvested according to ancient lunar cycles.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-10 h-10 shrink-0 border border-[#d97706]/30 flex items-center justify-center text-[#d97706] font-heritage">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-white font-heritage text-xl mb-2">
                        {item.title}
                      </h3>
                      <p className="text-stone-500 text-sm font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1508061461508-cb18c242f556?q=80&w=2070&auto=format&fit=crop"
                  alt="Artisans at work"
                  className="w-full h-full object-cover grayscale opacity-50"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 p-8 bg-[#d97706] text-black max-w-xs shadow-2xl">
                <p className="text-2xl font-heritage mb-2">
                  "
                  {isNe
                    ? 'प्रत्येक धागो पछाडि कथा हुन्छ।'
                    : 'Behind every thread is a story.'}
                  "
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest">
                  — {isNe ? 'किरात बुनकर सामूहिक' : 'KIRAT WEAVERS COLLECTIVE'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;

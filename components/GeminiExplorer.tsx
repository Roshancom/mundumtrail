import React, { useState, useRef, useEffect } from 'react';
import { getCulturalInsight } from '../services/geminiService';
import { ChatMessage, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface GeminiExplorerProps {
  lang?: Language;
}

const GeminiExplorer: React.FC<GeminiExplorerProps> = ({ lang = 'en' }) => {
  const isNe = lang === 'ne';
  const t = TRANSLATIONS[lang];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      content: isNe
        ? 'नमस्ते यात्री। म मुन्धुम ज्ञानको डिजिटल संरक्षक हुँ। मलाई पवित्र शिखरहरू, किरात संस्कारहरू, वा तपाईंको पहाडी यात्राको तयारीको बारेमा सोध्नुहोस्।'
        : 'Namaste traveler. I am the digital guardian of the Mundum wisdom. Ask me about the sacred peaks, the Kirat rituals, or how to prepare for your journey into the mist-covered hills.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    setTimeout(scrollToBottom, 50);

    const aiResponse = await getCulturalInsight(userMsg);
    setMessages((prev) => [
      ...prev,
      {
        role: 'model',
        content:
          aiResponse ||
          (isNe
            ? 'हिमालहरू अहिले शान्त छन्।'
            : 'The mountains are quiet right now.'),
      },
    ]);
    setIsLoading(false);
  };

  return (
    <section id="ai-guide" className="py-24 bg-[#020602]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heritage text-white mb-4">
            {isNe ? 'पहाडको साउती' : 'Whispers of the Mountains'}
          </h2>
          <p className="text-sm md:text-base text-stone-500 font-light">
            {isNe
              ? 'सांस्कृतिक अन्तर्दृष्टि र पदयात्रा योजनाको लागि एआई गाइडसँग परामर्श गर्नुहोस्।'
              : 'Consult the AI Guide for cultural insights and trek planning.'}
          </p>
        </div>

        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[500px] md:h-[650px]">
          <div className="p-4 md:p-6 bg-stone-900 border-b border-stone-800 flex items-center gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#d97706] flex items-center justify-center text-[#1c1917] shadow-[0_0_20px_rgba(217,119,6,0.3)]">
              <svg
                className="w-5 h-5 md:w-6 md:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-sm md:text-base font-semibold text-white tracking-wide">
                {isNe ? 'मुन्धुम ऋषि' : 'Mundum Sage'}
              </h3>
              <p className="text-[8px] md:text-[10px] text-[#d97706] uppercase tracking-[0.2em] font-black">
                {isNe ? 'एआई सांस्कृतिक गाइड' : 'AI Cultural Guide'}
              </p>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8 scroll-smooth"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#d97706 #1c1917',
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] md:max-w-[85%] p-4 md:p-5 rounded-2xl md:rounded-3xl shadow-lg leading-relaxed text-sm md:text-base ${
                    m.role === 'user'
                      ? 'bg-[#d97706] text-white rounded-tr-none font-medium'
                      : 'bg-stone-900/50 text-stone-200 rounded-tl-none border border-stone-800'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-stone-900/50 p-4 rounded-2xl md:rounded-3xl rounded-tl-none border border-stone-800 flex gap-2 items-center">
                  <div className="w-1.5 h-1.5 bg-[#d97706] rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[#d97706] rounded-full animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-[#d97706] rounded-full animate-bounce [animation-delay:-.5s]"></div>
                  <span className="text-[10px] md:text-xs text-stone-500 italic ml-2">
                    {isNe
                      ? 'पुर्खाहरूसँग परामर्श गर्दै...'
                      : 'Consulting ancestors...'}
                  </span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} className="h-2" />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-4 md:p-6 bg-stone-950 border-t border-stone-800 flex gap-2 md:gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isNe ? 'पुर्खाहरूलाई सोध्नुहोस्...' : 'Ask the ancestors...'
              }
              className="flex-1 bg-stone-900 border border-stone-800 text-white px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-[#d97706]/40 transition-all placeholder-stone-700"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#d97706] hover:bg-[#b45309] disabled:opacity-50 text-white px-4 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl transition-all font-black shadow-lg flex items-center gap-2 text-xs md:text-sm"
            >
              <span className="hidden sm:inline">
                {isNe ? 'परामर्श' : 'Consult'}
              </span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </form>

          {/* Suggested Questions */}
          <div className="p-4 bg-stone-950 border-t border-stone-900">
            <p className="text-[10px] text-stone-600 uppercase tracking-[0.2em] font-black mb-3 ml-1">
              {t.suggestedQuestionsTitle ||
                (isNe ? 'यो सोध्नुहोस्:' : 'Try asking:')}
            </p>
            <div className="flex flex-wrap gap-2">
              {(t.suggestedQuestions || []).map((q: string, i: number) => (
                <button
                  key={i}
                  onClick={() => {
                    setInput(q);
                    // Use a small timeout to let state update before triggering submit if we wanted to auto-submit
                    // but manual submit is safer for UX.
                  }}
                  className="px-3 py-1.5 bg-stone-900/50 border border-stone-800 rounded-lg text-[11px] text-stone-400 hover:text-[#d97706] hover:border-[#d97706]/50 transition-all text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GeminiExplorer;

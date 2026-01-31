import React, { useState, useRef } from 'react';

const AmbientAudio: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const windAudioRef = useRef<HTMLAudioElement | null>(null);
  const birdsAudioRef = useRef<HTMLAudioElement | null>(null);

  const toggleAudio = () => {
    if (!windAudioRef.current) {
      windAudioRef.current = new Audio(
        'https://assets.mixkit.co/active_storage/sfx/2522/2522-preview.mp3'
      ); // Wind loop
      windAudioRef.current.loop = true;
      windAudioRef.current.volume = 0.2;
    }

    if (!birdsAudioRef.current) {
      // Himalayan Birds / Nature sounds
      birdsAudioRef.current = new Audio(
        'https://assets.mixkit.co/active_storage/sfx/13/13-preview.mp3'
      );
      birdsAudioRef.current.loop = true;
      birdsAudioRef.current.volume = 0.15;
    }

    if (isPlaying) {
      windAudioRef.current.pause();
      birdsAudioRef.current.pause();
    } else {
      windAudioRef.current
        .play()
        .catch((e) => console.error('Audio block:', e));
      birdsAudioRef.current
        .play()
        .catch((e) => console.error('Audio block:', e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <button
        onClick={toggleAudio}
        className={`w-12 h-12 rounded-full border border-stone-800 flex items-center justify-center transition-all ${isPlaying ? 'bg-[#d97706] text-white animate-pulse' : 'bg-stone-900 text-stone-500 hover:text-white'}`}
        title="Toggle Ambient Nature Sounds"
      >
        {isPlaying ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828a1 1 0 010-1.415z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default AmbientAudio;

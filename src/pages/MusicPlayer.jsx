
import React, { useRef, useState, useEffect } from "react";
import galleryMusic from "../assets/take-five.mp3";

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
    }
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <div className="fixed bottom-7 right-7 z-[9999]">

      <audio
        ref={audioRef}
        src={galleryMusic}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        title={isPlaying ? "Pause gallery music" : "Play gallery music"}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-neutral-800 active:scale-95"
      >

        {isPlaying ? (
          // Pause icon
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
          >
            <path d="M7 4h3v16H7zM14 4h3v16h-3z" />
          </svg>
        ) : (
          // Music / play icon
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        )}

        {isPlaying && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
          </span>
        )}

      </button>

    </div>
  );
};

export default MusicPlayer;



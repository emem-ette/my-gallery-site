import React, { useState, useEffect } from "react";
import ReactHowler from "react-howler";
import musicFile from "../assets/Take-Five.mp3";

export default function MusicPlayer() {
  const [started, setStarted] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    // Trigger animation after mount
    setTimeout(() => setAnimate(true), 200);
  }, []);

  return (
    <>
      {/* Audio */}
      <ReactHowler
        src={musicFile}
        playing={started && playing}
        loop={true}
        volume={0.5}
      />

      {/* Luxury Entry Screen */}
      {!started && (
        <div
          className={`fixed inset-0 bg-black flex flex-col 
                      items-center justify-center text-white z-50
                      transition-opacity duration-1000
                      ${animate ? "opacity-100" : "opacity-0"}`}
        >
          {/* Animated Title */}
          <h1
            className={`font-light tracking-[0.3em] transition-all duration-1000 ease-out
                        ${
                          animate
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-6"
                        }
                        text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl
                        text-center px-4 sm:px-6 md:px-8 font-barlow font-extralight `}
          >
            WELCOME TO GEMINI ARTS 
          </h1>

          {/* Animated Button */}
          <button
            onClick={() => setStarted(true)}
            className={`mt-8 sm:mt-10 md:mt-12 lg:mt-14 xl:mt-16 2xl:mt-20
                        px-6 sm:px-8 md:px-10 lg:px-12 xl:px-14 2xl:px-16
                        py-3 sm:py-3.5 md:py-4 lg:py-4.5 xl:py-5 2xl:py-6
                        border border-white rounded-full tracking-widest text-sm 
                        sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl
                        transition-all duration-1000 delay-300
                        hover:bg-white hover:text-black font-barlow font-extralight `}
          >
            ENTER EXPERIENCE
          </button>
        </div>
      )}

      {/* Floating Black Speaker */}
      {started && (
        <div className="fixed bottom-4 sm:bottom-5 md:bottom-6 lg:bottom-7 xl:bottom-8 2xl:bottom-10 
                        right-4 sm:right-5 md:right-6 lg:right-7 xl:right-8 2xl:right-10 z-50">
          <button
            onClick={() => setPlaying(!playing)}
            className={`relative flex items-center justify-center
                        rounded-full bg-black shadow-2xl
                        transition-all duration-300
                        hover:scale-110
                        w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 xl:w-20 xl:h-20 2xl:w-24 2xl:h-24`}
          >
            {playing && (
              <span className="absolute inset-0 rounded-full bg-gray-700 animate-ping opacity-30"></span>
            )}

            {/* Speaker SVG */}
          <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="white"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
  className="relative w-6 h-6"
>
  {playing ? (
    <>
      {/* Speaker body */}
      <path d="M3 9v6h4l5 4V5L7 9H3z" />
      {/* Small sound waves */}
      <path d="M15 9a5 5 0 0 1 0 6" />
      <path d="M18 7a9 9 0 0 1 0 10" />
    </>
  ) : (
    <>
      <path d="M3 9v6h4l5 4V5L7 9H3z" />
      {/* Cross mark for muted */}
      <line x1="17" y1="9" x2="23" y2="15" />
      <line x1="23" y1="9" x2="17" y2="15" />
    </>
  )}
</svg>
          </button>
        </div>
      )}
    </>
  );
}
 
import React, { useState, useEffect } from "react";
import quatroString from "../images/quatro-string.jpeg";
import searchForFreedom from "../images/search-for-freedom.jpeg";
import oldWineNewSkin from "../images/old-wine.jpeg";
import drawingWorkshop from "../images/drawing-workshop.jpeg";
import reincarnation from "../images/reincarnation.jpeg";


// EXHIBITION DATA
const exhibitions = [
  {
    id: 1,
    title: "QUATRO STRING",
    category: "GROUP EXHIBITION",
    date: "MAY 31 – JUNE 14, 2025",
    image:  quatroString ,
    description:
      "Quatro String is a group exhibition featuring John Ogbeta, Ajayi Porter, Asholasa Daniel and Fasalejo Tobiloba. Bringing together four distinct artistic voices, the exhibition creates a space for creative dialogue, individual perspectives and shared artistic expression.",
  },
  {
    id: 2,
    title: "THE SEARCH FOR FREEDOM",
    category: "SOLO EXHIBITION",
    date: "APRIL 27, 2024",
    image: searchForFreedom,
    description:
      "The Search for Freedom is a solo exhibition featuring the works of Gift Osague. Through expressive imagery, colour and composition, the exhibition invites audiences to reflect on freedom, identity and the complexities of the human experience.",
  },
  {
    id: 3,
    title: "OLD WINE, NEW SKIN",
    category: "GROUP EXHIBITION",
    date: "AUGUST 5 – 19, 2023",
    image: oldWineNewSkin,
    description:
      "Old Wine, New Skin brings together a group of artists whose works explore different perspectives on artistic expression. The exhibition presents a meeting point between established ideas, evolving identities and contemporary creative interpretations.",
  },
  {
    id: 4,
    title: "DRAWING WORKSHOP",
    category: "ART WORKSHOP",
    date: "APRIL 25 – 26, 2026",
    image: drawingWorkshop,
    description:
      "Organised by Gemini Art Gallery in collaboration with the J. Randle Centre for Yoruba Culture and History, this two-day drawing workshop brings together artists, facilitators and creative enthusiasts. It provides an opportunity for artistic learning, experimentation and the exchange of creative ideas.",
  },
  {
    id: 5,
    title: "REINCARNATION",
    category: "VISUAL MEET DANCE",
    date: "JUNE 5 – 7, 2026",
    image: reincarnation,
    description:
      "Reincarnation: Visual Meet Dance is a multidisciplinary presentation that brings visual art and dance into a shared creative experience. Through movement, performance and visual storytelling, the event explores the relationship between artistic expression and the human body.",
  },
];

// MAIN COMPONENT
export default function Exhibitions() {
  const [selectedExhibition, setSelectedExhibition] = useState(null);

  // CLOSE POPUP WITH ESCAPE KEY
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedExhibition(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <main className="bg-white min-h-screen px-1 sm:px-4 md:px-6 lg:px-10 py-10">

      {/* PAGE HEADER */}
      <div className="mb-16">
        <h1 className="font-barlow font-extralight text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] 2xl:text-[26px] tracking-wide">
          EXHIBITIONS
        </h1>

      
      </div>

      {/* EXHIBITION GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

        {exhibitions.map((exhibition) => (
          <button
            key={exhibition.id}
            type="button"
            onClick={() => setSelectedExhibition(exhibition)}
            aria-label={`View ${exhibition.title}`}
            className="group relative overflow-hidden cursor-pointer bg-gray-100 aspect-4/5 text-left w-full"
          >

            {/* EXHIBITION IMAGE */}
            <img
              src={exhibition.image}
              alt={exhibition.title}
              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/75 group-focus:bg-black/75 transition-all duration-500" />

            {/* SLIDING TEXT */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-white opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 group-focus:opacity-100 group-focus:translate-y-0 transition-all duration-500">

              <span className="text-xs tracking-[3px] mb-3 text-gray-300">
                {exhibition.category}
              </span>

              <h2 className="font-barlow font-extralight text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] 2xl:text-[26px] md:text-3xl font-light mb-3">
                {exhibition.title}
              </h2>

              <p className="text-xs tracking-widest text-gray-300">
                {exhibition.date}
              </p>

              <span className="mt-6 text-sm border-b border-white w-fit pb-1">
                EXPLORE EXHIBITION →
              </span>

            </div>
          </button>
        ))}

      </div>

      {/* EXHIBITION POPUP */}
      {selectedExhibition && (
        <div
          onClick={() => setSelectedExhibition(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={selectedExhibition.title}
        >

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2"
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setSelectedExhibition(null)}
              className="absolute top-4 right-4 z-10 text-3xl text-black hover:rotate-90 transition-transform duration-300"
              aria-label="Close exhibition"
            >
              ×
            </button>

            {/* POPUP IMAGE */}
            <div className="bg-gray-100 flex items-center justify-center min-h-75">
              <img
                src={selectedExhibition.image}
                alt={selectedExhibition.title}
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>

            {/* POPUP CONTENT */}
            <div className="p-8 md:p-12 flex flex-col justify-center">

              <span className="text-xs tracking-[3px] text-gray-500 mb-5">
                {selectedExhibition.category}
              </span>

              <h2 className="font-barlow text-3xl md:text-4xl font-light mb-4">
                {selectedExhibition.title}
              </h2>

              <p className="text-xs tracking-widest text-gray-500 mb-8">
                {selectedExhibition.date}
              </p>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-barlow text-sm tracking-widest mb-4">
                  ABOUT THE EXHIBITION
                </h3>

                <p className="font-barlow text-gray-600 text-sm md:text-base leading-relaxed">
                  {selectedExhibition.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedExhibition(null)}
                className="mt-10 text-left text-xs tracking-widest hover:text-gray-400 transition-colors"
              >
                CLOSE ×
              </button>

            </div>
          </div>
        </div>
      )}

    </main>
  )
    {/* Horizontal Line */}
      <div className="border-t border-[#ebebeb] mx-4 sm:mx-4 md:mx-4 lg:mx-8"></div>

      {/* Footer Section */}
      <section
        id="footer"
        className="bg-white py-6 sm:py-8 md:py-10 lg:py-12 px-4 sm:px-6 md:px-8 lg:px-12 text-center space-y-4">
        {/* Manage Cookies */}
        <h5 className="font-barlow font-extralight text-[#737373] text-[10px] sm:text-[8px] md:text-[10px] lg:text-[10px] xl:text-[10px] 2xl:text-[10px]">
          Manage Cookies
        </h5>

        {/* Copyright and Site Info */}
        <div className="flex flex-col md:flex-row justify-start md:justify-between gap-2 md:gap-4 text-[#737373]">
          <h5 className="font-barlow font-extralight text-[10px] sm:text-[8px] md:text-[10px] lg:text-[10px] xl:text-[10px] 2xl:text-[10px]">
            COPYRIGHT &copy; 2025 GEMINI ARTS
          </h5>
          <h5 className="font-barlow font-extralight text-[10px] sm:text-[8px] md:text-[10px] lg:text-[10px] xl:text-[10px] 2xl:text-[10px]">
            SITE BY R
          </h5>
        </div>

        {/* Social Media Icons */}
        <div className="socialMedia-icons flex justify-center gap-4 mt-4">
          {/* Facebook */}
          <a href="https://www.facebook.com/Geminiartsdeal/ " className="text-gray-600 hover:text-yellow-600 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .732.592 1.324 1.325 1.324h11.495v-9.294h-3.13v-3.622h3.13v-2.671c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.464.099 2.796.143v3.24l-1.918.001c-1.504 0-1.796.716-1.796 1.764v2.312h3.587l-.467 3.622h-3.12v9.294h6.116c.732 0 1.324-.592 1.324-1.324v-21.35c0-.733-.592-1.325-1.324-1.325z" />
            </svg>
          </a>

          {/* Instagram */}
          <a href="https://www.instagram.com/geminiartsgallery/" className="text-gray-600 hover:text-yellow-500 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.849.07 1.366.062 2.633.343 3.608 1.318.975.975 1.256 2.242 1.318 3.608.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.849c-.062 1.366-.343 2.633-1.318 3.608-.975.975-2.242 1.256-3.608 1.318-1.265.058-1.645.07-4.849.07s-3.584-.012-4.849-.07c-1.366-.062-2.633-.343-3.608-1.318-.975-.975-1.256-2.242-1.318-3.608-.058-1.265-.07-1.645-.07-4.849s.012-3.584.07-4.849c.062-1.366.343-2.633 1.318-3.608.975-.975 2.242-1.256 3.608-1.318 1.265-.058 1.645-.07 4.849-.07zm0-2.163c-3.259 0-3.667.012-4.947.072-1.281.06-2.564.343-3.637 1.417-1.073 1.073-1.356 2.356-1.416 3.637-.06 1.28-.072 1.688-.072 4.947s.012 3.667.072 4.947c.06 1.281.343 2.564 1.416 3.637 1.073 1.073 2.356 1.356 3.637 1.416 1.28.06 1.688.072 4.947.072s3.667-.012 4.947-.072c1.281-.06 2.564-.343 3.637-1.416 1.073-1.073 1.356-2.356 1.416-3.637.06-1.28.072-1.688.072-4.947s-.012-3.667-.072-4.947c-.06-1.281-.343-2.564-1.416-3.637-1.073-1.073-2.356-1.356-3.637-1.416-1.28-.06-1.688-.072-4.947-.072z" />
              <circle cx="12" cy="12" r="3.5" />
            </svg>
          </a>
        </div>
        </section>

  
}

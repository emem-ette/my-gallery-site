import React from "react";
import { Link } from "react-router-dom";

export default function SamsonAkinnireExhibition() {
  return (
    <>
      {/* ===================== EXHIBITION SECTION ===================== */}
      <section
        className="bg-white min-h-screen pt-24 sm:pt-28 md:pt-32 lg:pt-26 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-32"
      >
        {/* Top Navigation */}
        <div
          className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0 mb-10 sm:mb-12 md:mb-14"
        >
          {/* Artist Name */}
          <h1
            className="font-barlow font-extralight text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] 2xl:text-[26px] tracking-wide"
          >
            SAMSON AKINNIRE
          </h1>

          {/* Navigation Links */}
          <div
            className="flex gap-6 text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] font-light"
          >
           <Link to="/artist/samson-akinnire" className="hover:opacity-60 transition duration-300">BIOGRAPHY</Link>

            <span className="text-black-400 cursor-default">
              EXHIBITION
            </span>
          </div>
        </div>

        {/* ===================== EXHIBITION CONTENT ===================== */}
<div className="max-w-7xl mx-auto">

  {/* Exhibition List */}
  <div className="max-w-4xl">

    {/* Exhibition 1 */}
    <div className="mb-12 sm:mb-14 md:mb-16">
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-3 md:gap-8">

        <p
          className="font-barlow font-extralight
            text-black
            text-[13px] sm:text-[14px] md:text-[15px]"
        >
         5th - 24th June 2025
        </p>

        <div>
          <h3
            className="font-barlow font-extralight
              text-[17px] sm:text-[18px] md:text-[20px]
              tracking-wide"
          >
            UNITED NATION DEVELOPMENT PROGRAM/EXHBITION
          </h3>

          <p
            className="font-barlow font-extralight
              text-[#737373]
              text-[13px] sm:text-[14px] md:text-[15px]
              mt-2"
          >
            17th Alfred Rewane Road, Ikoyi, Lagos, Nigeria
          </p>
        </div>

      </div>
    </div>


    {/* Exhibition 2 */}
    <div className="mb-12 sm:mb-14 md:mb-16">
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-3 md:gap-8">

        <p
          className="font-barlow font-extralight
            text-black
            text-[13px] sm:text-[14px] md:text-[15px]"
        >
          13th - 27th September, 2024
        </p>

        <div>
          <h3
            className="font-barlow font-extralight
              text-[17px] sm:text-[18px] md:text-[20px]
              tracking-wide"
          >
            CANVAS INTERNATIONAL ART FAIR "BODYSPACES"
          </h3>

          <p
            className="font-barlow font-extralight
              text-[#737373]
              text-[13px] sm:text-[14px] md:text-[15px]
              mt-2"
          >
            Palazzo-Albizzicapello at 60th Veniece Biennale, Italy
          </p>
        </div>

      </div>
    </div>


    {/* Exhibition 3 */}
    <div className="mb-12 sm:mb-14 md:mb-16">
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-3 md:gap-8">

        <p
          className="font-barlow font-extralight
            text-black
            text-[13px] sm:text-[14px] md:text-[15px]"
        >
          19th - 21st January, 2024
        </p>

        <div>
          <h3
            className="font-barlow font-extralight
              text-[17px] sm:text-[18px] md:text-[20px]
              tracking-wide"
          >
            MARINA BAY SANDS SINGAPORE, SANDS EXPO & CONVENTION CENTRE
          </h3>

          <p
            className="font-barlow font-extralight
              text-[#737373]
              text-[13px] sm:text-[14px] md:text-[15px]
              mt-2"
          >
            Pearl Lam Art Galleries, Bayfront Ave, Singapore
          </p>
        </div>

      </div>
    </div>


    {/* Exhibition 4 */}
    <div className="mb-12 sm:mb-14 md:mb-16">
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-3 md:gap-8">

        <p
          className="font-barlow font-extralight
            text-black
            text-[13px] sm:text-[14px] md:text-[15px]"
        >
          April 6th - 6th May, 2023
        </p>

        <div>
          <h3
            className="font-barlow font-extralight
              text-[17px] sm:text-[18px] md:text-[20px]
              tracking-wide"
          >
          NEXUS, NIKE ART GALLERY, GROUP EXHIBITION
          </h3>

          <p
            className="font-barlow font-extralight
              text-[#737373]
              text-[13px] sm:text-[14px] md:text-[15px]
              mt-2"
          >
            Lagos Intercontinental Hotel, Kofo Abayomi Street, Victoria Island, Lagos, Nigeria
          </p>
        </div>

      </div>
    </div>


    {/* Exhibition 5 */}
    <div className="mb-4">
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-3 md:gap-8">

        <p
          className="font-barlow font-extralight
            text-black
            text-[13px] sm:text-[14px] md:text-[15px]"
        >
          13th November, 2022
        </p>

        <div>
          <h3
            className="font-barlow font-extralight
              text-[17px] sm:text-[18px] md:text-[20px]
              tracking-wide"
          >
            SOGAL AUCTION
          </h3>

          <p
            className="font-barlow font-extralight
              text-[#737373]
              text-[13px] sm:text-[14px] md:text-[15px]
              mt-2"
          >
            Signature Beyond Gallery, 107 Awolowo Road, Ikoyi, Lagos, Nigeria
          </p>
        </div>

      </div>
    </div>

  </div>
</div>
      </section>

      {/* ===================== DIVIDER ===================== */}
      <div className="border-t border-[#ebebeb] mx-4 sm:mx-6 md:mx-8 lg:mx-12"></div>

      {/* ===================== FOOTER ===================== */}
      <section
        id="footer"
        className="bg-white py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8 lg:px-12 text-center space-y-3"
      >
        {/* Manage Cookies */}
        <h5
          className="flex flex-col md:flex-row justify-between gap-2 font-barlow font-extralight text-[#737373] text-[10px] sm:text-[8px] md:text-[10px] lg:text-[10px]"
        >
          Manage Cookies
        </h5>

        {/* Copyright */}
        <div
          className="flex flex-col md:flex-row justify-between gap-2 text-[#737373]"
        >
          <h5
            className="font-barlow font-extralight text-[12px] sm:text-[13px] md:text-[14px]"
          >
            COPYRIGHT &copy; 2025 GEMINI ARTS
          </h5>

          <h5
            className="font-barlow font-extralight text-[12px] sm:text-[13px] md:text-[14px]"
          >
            SITE BY R
          </h5>
        </div>

        {/* ===================== SOCIAL MEDIA ICONS ===================== */}
        <div className="socialMedia-icons flex justify-center gap-4 mt-4 pb-4">
          {/* Facebook */}
          <a
            href="https://www.facebook.com/Geminiartsdeal/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition-colors"
            aria-label="Facebook"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .732.592 1.324 1.325 1.324h11.495v-9.294h-3.13v-3.622h3.13v-2.671c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.464.099 2.796.143v3.24l-1.918.001c-1.504 0-1.796.716-1.796 1.764v2.312h3.587l-.467 3.622h-3.12v9.294h6.116c.732 0 1.324-.592 1.324-1.324v-21.35c0-.733-.592-1.325-1.324-1.325z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/geminiartsgallery/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-pink-500 transition-colors"
            aria-label="Instagram"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.849.07 1.366.062 2.633.343 3.608 1.318.975.975 1.256 2.242 1.318 3.608.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.849c-.062 1.366-.343 2.633-1.318 3.608-.975.975-2.242 1.256-3.608 1.318-1.265.058-1.645.07-4.849.07s-3.584-.012-4.849-.07c-1.366-.062-2.633-.343-3.608-1.318-.975-.975-1.256-2.242-1.318-3.608-.058-1.265-.07-1.645-.07-4.849s.012-3.584-.07-4.849c-.062-1.281-.343-2.564-1.416-3.637-1.073-1.073-2.356-1.356-3.637-1.416-1.28-.06-1.688-.072-4.947-.072zm0-2.163c-3.259 0-3.667.012-4.947.072-1.281.06-2.564.343-3.637 1.417-1.073 1.073-1.356 2.356-1.416 3.637-.06 1.28-.072 1.688-.072 4.947s.012 3.667.072 4.947c.06 1.281.343 2.564 1.416 3.637 1.073 1.073 2.356 1.356 3.637 1.416 1.28.06 1.688.072 4.947.072s3.667-.012 4.947-.072c1.281-.06 2.564-.343 3.637-1.416 1.073-1.073 1.356-2.356 1.416-3.637.06-1.28.072-1.688.072-4.947s-.012-3.667-.072-4.947c-.06-1.281-.343-2.564-1.416-3.637-1.073-1.073-2.356-1.356-3.637-1.416-1.28-.06-1.688-.072-4.947-.072z" />
              <circle cx="12" cy="12" r="3.5" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}
import React from 'react';
import { Link } from "react-router-dom";

export default function Artists() {
  return (
    <>
      {/* Artists Section */}
      <section
        id="artists-list"
        className="bg-white py-24 sm:py-32 md:py-40 lg:py-20 xl:py-56 2xl:py-64 px-4 sm:px-6 md:px-8 lg:px-12"
      >
        {/* Section Title */}
        <h2 className=" font-barlow font-extralight text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] 2xl:text-[26px] px-2 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8  mb-12">
          ARTISTS
        </h2>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          <Link
            to="/artist/samson-akinnire"
            className="artist-link hover:text-black-600 transition-colors"
          >
            <h3 className="font-barlow font-extralight text-[14px] sm:text-[16px] md:text-[16px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] py-4 px-4 sm:px-6">
              SAMSON AKINNIRE
            </h3>
          </Link>

          <Link
            to="/artist/agemo-francis"
            className="artist-link hover:text-black-600 transition-colors"
          >
            <h3 className="font-barlow font-extralight text-[14px] sm:text-[16px] md:text-[16px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] py-4 px-4 sm:px-6">
              AGEMO FRANCIS
            </h3>
          </Link>

         

          <Link
            to="/artist/jefferson-jonahan"
            className="artist-link hover:text-black-600 transition-colors"
          >
            <h3 className="font-barlow font-extralight text-[14px] sm:text-[16px] md:text-[16px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] py-4 px-4 sm:px-6">
              JEFFERSON JONAHAN
            </h3>
          </Link>

          <Link
            to="/artist/asholasa-daniel"
            className="artist-link hover:text-black-600 transition-colors"
          >
            <h3 className="font-barlow font-extralight text-[14px] sm:text-[16px] md:text-[16px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] py-4 px-4 sm:px-6">
              ASHOLASA DANIEL
            </h3>
          </Link>

          <Link
            to="/artist/pelumi-ponmile"
            className="artist-link hover:text-black-600 transition-colors"
          >
            <h3 className="font-barlow font-extralight text-[14px] sm:text-[16px] md:text-[16px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] py-4 px-4 sm:px-6">
              PELUMI PONMILE
            </h3>
          </Link>

          <Link
            to="/artist/merit-blessing-afegbua"
            className="artist-link hover:text-black-600 transition-colors"
          >
            <h3 className="font-barlow font-extralight text-[14px] sm:text-[16px] md:text-[16px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] py-4 px-4 sm:px-6">
              MERIT BLESSING AFEGBUA
            </h3>
          </Link>
        </div>
      </section>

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
    </>
  );
}
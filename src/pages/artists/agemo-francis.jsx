import React from "react";
import { Link } from "react-router-dom";
import agemoFrancis from "../../images/agemoFrancis.jpeg";

export default function AgemoFrancis() {
  return (
    <>
      <section
        id="agemoFrancis"
        className="bg-white 
        py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 2xl:py-40
        px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20"
      >
        
       {/* Top Header Row */}
<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4 mb-10 sm:mb-12">

  {/* Artist Name */}
  <h1
    className="font-barlow font-extralight tracking-wide
    text-[16px] sm:text-[18px] md:text-[20px] 
    lg:text-[22px] xl:text-[24px] 2xl:text-[28px]"
  >
    AGEMO FRANCIS
  </h1>
          
         

          {/* Links */}
         <div
    className="
    flex gap-5 sm:gap-6
    text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px]
    "
  >
    <a
      href="#"
      className="hover:text-black-600 transition-colors"
    >
      BIOGRAPHY
    </a>

    <Link
      to="/artist/agemo-francis/exhibition"
      className="hover:text-black-600 transition-colors"
    >
      EXHIBITION
    </Link>
  </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-20 items-start">
            
            {/* Text Section */}
            <div className="w-full lg:w-1/2 space-y-10 text-[#333]">
              
              {/* Biography */}
              <div>
                <h3
                  className="font-barlow font-extralight mb-4
                  text-[16px] sm:text-[18px] md:text-[19px] 
                  lg:text-[20px]"
                >
                  BIOGRAPHY
                </h3>

                <p
                  className="font-barlow font-extralight leading-relaxed
                  text-[14px] sm:text-[15px] md:text-[16px]
                  lg:text-[16px] xl:text-[17px]">
                   Agemo Sewanu Francis is a Nigerian born Artist who lives and works in Badagry, Lagos State. He studied Fine Art at Delta State University, Abraka (2008) where he majored in Sculpture. He chooses the art and elements that forged his youth. Agemo grew under the influence of the Art and Cultures of the sources of his village, his grandfather being one of the dignitary traditional worshippers of his village. Agemo was raised surrounded by objects, statuettes, totems, masks etc used by his grandfather - these sources of inspiration are inserted thoroughly in his work. Agemo’s works usually show the duality between tradition and contemporaneity. 
                  
                </p>
              </div>

              {/* Statement */}
              <div>
                <h3
                  className="font-barlow font-extralight mb-4
                  text-[16px] sm:text-[18px] md:text-[19px] 
                  lg:text-[20px]"
                >
                  STATEMENT
                </h3>

                <p
                  className="font-barlow font-extralight leading-relaxed
                  text-[14px] sm:text-[15px] md:text-[16px]
                  lg:text-[16px] xl:text-[17px]"
                >
                  Francis Agemo, a graduate of Delta State University in Abraka, utilises his art to examine the coexistence of tradition and modernity in the present-day Nigerian society. His creations are politically charged, featuring portraits that celebrate both the ordinary lives of people and the idea of good citizenship. Agemo’s art encapsulates the contrasting realities of contemporary Nigeria, from the tranquility of rural areas to the bustling cities where corruption and exhaustion is in constant conflict, fuelling the pursuit of wealth. His drawings and sculptures explore the complexities of a world where money and influence creates a vast chasm between prosperity and poverty.
                </p>
              </div>
            </div>

            {/* Image Section */}
<div className="w-full lg:w-1/2 mt-15 lg:mt-20 pl-20 group">
  <div className="relative overflow-hidden max-w-[500px] mx-auto lg:ml-auto">
    <img
      src={agemoFrancis}
      alt="Agemo Francis"
      className="
        w-full
        h-[320px] sm:h-[380px] md:h-[420px] lg:h-[450px]
        object-cover
        transition-transform duration-700 ease-out
        group-hover:scale-105
      "
    />

    {/* Subtle hover overlay */}
    <div
      className="
        absolute inset-0
        bg-black/0
        group-hover:bg-black/10
        transition-all duration-700
      "
    ></div>
  </div>
</div>
            {/*<div className="w-full lg:w-1/2 mt-20">
              <img
                src={pelumiPonmile}
                alt="Pelumi Ponmile"
                className="w-full h-auto object-cover rounded-xl shadow-lg"
              />
            </div>*/}

          </div>
        </div>
      </section>
{/* ===================== DIVIDER ===================== */}
<div className="border-t border-[#ebebeb] mx-4 sm:mx-6 md:mx-8 lg:mx-12"></div>


{/* ===================== FOOTER ===================== */}
<section id="footer"className="bg-white py-6 sm:py-8 md:py-10 lg:py-12 px-4 sm:px-6 md:px-8 lg:px-12 text-center space-y-4">
  {/* Manage Cookies */}
  <h5 className=" flex flex-col md:flex-row justify-between gap-2 font-barlow font-extralight text-[#737373] text-[10px] sm:text-[8px] md:text-[10px] lg:text-[10px] xl:text-[10px] 2xl:text-[10px] ">
    Manage Cookies
  </h5>

  {/* Copyright */}
  <div className="flex flex-col md:flex-row justify-between gap-2 text-[#737373]">
    <h5 className="font-barlow font-extralight text-[#737373] text-[10px] sm:text-[8px] md:text-[10px] lg:text-[10px] xl:text-[10px] 2xl:text-[10px]">
      COPYRIGHT &copy; 2025 GEMINI ARTS
    </h5>

    <h5 className="font-barlow font-extralight text-[#737373] text-[10px] sm:text-[8px] md:text-[10px] lg:text-[10px] xl:text-[10px] 2xl:text-[10px]" >
      SITE BY R
    </h5>
  </div>

  {/* Social Media Icons */}
  
    {/* Icons remain same */}
     {/* Social Media Icons */}
        <div className="socialMedia-icons flex justify-center gap-4 mt-4 pb-4">
          {/* Example icons */}
          <a href="https://www.facebook.com/Geminiartsdeal/ " className="text-gray-600 hover:text-yellow-500 transition-colors">
            {/* Facebook SVG */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .732.592 1.324 1.325 1.324h11.495v-9.294h-3.13v-3.622h3.13v-2.671c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.464.099 2.796.143v3.24l-1.918.001c-1.504 0-1.796.716-1.796 1.764v2.312h3.587l-.467 3.622h-3.12v9.294h6.116c.732 0 1.324-.592 1.324-1.324v-21.35c0-.733-.592-1.325-1.324-1.325z" />
            </svg>
          </a>
          
          <a href="https://www.instagram.com/geminiartsgallery/" className="text-gray-600 hover:text-yellow-500 transition-colors">
            {/* Instagram SVG */}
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

import React from "react";

function Contact() {
  return (
    <>
      {/* ================= CONTACT INFO ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 2xl:px-16 py-12 sm:py-16 lg:py-20">
        <h2 className="font-barlow font-extralight text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] 2xl:text-[26px] px-2 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8  mb-12 uppercase">
          CONTACT
        </h2>

        <div className="grid md:grid-cols-2 gap-10 md:gap-14 lg:gap-20 items-start">
          
          {/* Left Content */}
          <div>
            <h3 className="font-barlow font-extralight 
        text-[16px] sm:text-[18px] md:text-[20px] 
        lg:text-[22px] xl:text-[24px] 2xl:text-[28px]  text-sm sm:text-base md:text-lg tracking-widest uppercase mb-4 sm:mb-6">
              GEMINI ARTS GALLERY
            </h3>

            <p className="font-barlow font-extralight  mb-4 sm:mb-6 text-sm sm:text-base text-gray-600 leading-relaxed">
              27/29 Kings George V Rd, Onikan, Lagos, 101231
            </p>

            <p className="font-barlow font-extralight  mb-2 text-sm sm:text-base text-gray-600">
              T <span className="ml-2">+234 802 393 6743</span>
            </p>

            <p className="font-barlow font-extralight text-sm sm:text-base text-gray-600">
              E <span className="ml-2">geminiartsgallery@gmail.com</span>
            </p>

            {/* Divider */}
            <div className="mt-8 sm:mt-10 h-px bg-gray-300 w-full sm:w-3/4"></div>
          </div>

          {/* Right Image */}
          <div>
            <img
              src="/gallery.jpg"
              alt="Gallery Interior"
              className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">

          <h2 className="font-barlow font-extralight text-xs sm:text-sm tracking-[0.4em] uppercase mb-8 sm:mb-10 lg:mb-12">
            Contact Us Here
          </h2>

          <form className="space-y-6 sm:space-y-8">

            {/* Name */}
            <div className="grid md:grid-cols-4 gap-4 sm:gap-6 items-center">
              <label className="font-barlow font-extralight  text-xs sm:text-sm">
                Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="md:col-span-3 w-full border border-gray-300 bg-white px-3 sm:px-4 py-2 sm:py-3 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Email */}
            <div className="grid md:grid-cols-4 gap-4 sm:gap-6 items-center">
              <label className="font-barlow font-extralight text-xs sm:text-sm">
                Email<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                className="md:col-span-3 w-full border border-gray-300 bg-white px-3 sm:px-4 py-2 sm:py-3 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Phone */}
            <div className="grid md:grid-cols-4 gap-4 sm:gap-6 items-center">
              <label className="font-barlow font-extralight  text-xs sm:text-sm">Phone</label>
              <input
                type="text"
                className="md:col-span-3 w-full border border-gray-300 bg-white px-3 sm:px-4 py-2 sm:py-3 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Message */}
            <div className="grid md:grid-cols-4 gap-4 sm:gap-6">
              <label className="font-barlow font-extralight  text-xs sm:text-sm pt-2 sm:pt-3">
                Message
              </label>
              <textarea
                rows="6"
                className="md:col-span-3 w-full border border-gray-300 bg-white px-3 sm:px-4 py-2 sm:py-3 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* Newsletter */}
            <div className="grid md:grid-cols-4 gap-4 sm:gap-6 items-center">
              <label className="font-barlow font-extralight  text-xs sm:text-sm">
                Receive newsletters<span className="text-red-500">*</span>
              </label>

              <div className="md:col-span-3 flex gap-6 sm:gap-8 text-xs sm:text-sm">
                <label className="flex items-center gap-2">
                  <input type="radio" name="newsletter" className="accent-black font-barlow font-extralight  " />
                  Yes
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="newsletter" className="accent-black font-barlow font-extralight  " />
                  No
                </label>
              </div>
            </div>

            {/* Button */}
            <div className="md:ml-[25%] pt-4 sm:pt-6">
              <button
                type="submit"
                className= " font-barlow font-extralight bg-black text-white px-6 sm:px-8 py-3 sm:py-4 tracking-[0.3em] text-[10px] sm:text-xs uppercase hover:bg-gray-800 transition"
              >
                Send Enquiry
              </button>
            </div>

          </form>
        </div>
      </section>

      {/* ================= INFO SECTION ================= */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">

          <div className="h-px bg-gray-200 w-full mb-10 sm:mb-12"></div>

          <p className=" font-barlow font-extralight  text-[11px] sm:text-xs text-gray-500 mb-4 sm:mb-6">
            * denotes required fields
          </p>

          <p className=" font-barlow font-extralight text-xs sm:text-sm text-gray-500 leading-relaxed max-w-3xl">
            In order to respond to your enquiry, we will process the personal data
            you have supplied in accordance with our privacy policy (available on
            request). You can unsubscribe or change your preferences at any time
            by clicking the link in our emails.
          </p>

        </div>
      </section>

      {/* ================= FOOTER DIVIDER ================= */}
      <div className="border-t border-[#ebebeb] mx-4 sm:mx-6 md:mx-8 lg:mx-12"></div>

      {/* ================= FOOTER ================= */}
      <section className="bg-white py-6 sm:py-8 px-4 sm:px-6 md:px-8 lg:px-12 space-y-4">

        <h5 className=" font-barlow font-extralight text-[11px] sm:text-xs md:text-sm text-[#737373]">
          Manage Cookies
        </h5>

        <div className="flex flex-col md:flex-row justify-between gap-3 text-[#737373] text-[11px] sm:text-xs md:text-sm">
          <h5 className="font-barlow font-extralight  ">COPYRIGHT © 2025 GEMINI ARTS</h5>
          <h5 className="font-barlow font-extralight ">SITE BY R</h5>
        </div>

        <div className="flex justify-center md:justify-start gap-5 pt-4">
          {/* Icons */}
          </div>
      </section>
    </>
  );
}

export default Contact;
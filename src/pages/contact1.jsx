
import React, { useState } from "react";

function Contact() {
  const [status, setStatus] = useState("idle");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    newsletter: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = "https://formspree.io/f/YOUR_FORMSPREE_ID";

    if (endpoint.includes("YOUR_FORMSPREE_ID")) {
      setStatus("error");
      console.error("Add your actual Formspree form ID.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const result = await response.json();
        console.error("Formspree error:", result);
        throw new Error("Form submission failed");
      }

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        newsletter: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    }
  };

  return (
    <>
      {/* CONTACT INFORMATION */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 lg:py-12">

        <h2 className="font-barlow font-extralight text-base sm:text-lg md:text-xl px-2 py-3 mb-6 uppercase">
          CONTACT
        </h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-10 lg:gap-14 items-start">

          <div>
            <h3 className="font-barlow font-extralight text-base sm:text-lg md:text-xl lg:text-2xl tracking-widest uppercase mb-3">
              GEMINI ARTS GALLERY
            </h3>

            <p className="font-barlow font-extralight mb-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              27/29 Kings George V Rd, Onikan, Lagos, 101231
            </p>

            <p className="font-barlow font-extralight mb-2 text-sm text-gray-600">
              T{" "}
              <a href="tel:+2348023936743" className="ml-2 hover:text-black transition">
                +234 802 393 6743
              </a>
            </p>

            <p className="font-barlow font-extralight text-sm text-gray-600">
              E{" "}
              <a
                href="mailto:geminiartsgallery@gmail.com"
                className="ml-2 hover:text-black transition"
              >
                geminiartsgallery@gmail.com
              </a>
            </p>

            <div className="mt-6 h-px bg-gray-300 w-full sm:w-3/4" />
          </div>

          <div>
            <img
              src="/gallery.jpg"
              alt="Gemini Arts Gallery Interior"
              className="w-full h-[220px] sm:h-[260px] md:h-[300px] lg:h-[340px] object-cover"
            />
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}

      <section className="py-8 sm:py-10 lg:py-12">

        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">

          <h2 className="font-barlow font-extralight text-xs sm:text-sm tracking-[0.3em] uppercase mb-6 sm:mb-8">
            Contact Us Here
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

            {/* NAME */}

            <div className="grid md:grid-cols-4 gap-3 sm:gap-4 items-center">
              <label htmlFor="name" className="font-barlow font-extralight text-xs sm:text-sm">
                Name<span className="text-red-500">*</span>
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="md:col-span-3 w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* EMAIL */}

            <div className="grid md:grid-cols-4 gap-3 sm:gap-4 items-center">
              <label htmlFor="email" className="font-barlow font-extralight text-xs sm:text-sm">
                Email<span className="text-red-500">*</span>
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="md:col-span-3 w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* PHONE */}

            <div className="grid md:grid-cols-4 gap-3 sm:gap-4 items-center">
              <label htmlFor="phone" className="font-barlow font-extralight text-xs sm:text-sm">
                Phone
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                className="md:col-span-3 w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-black"
              />
            </div>

            {/* MESSAGE */}

            <div className="grid md:grid-cols-4 gap-3 sm:gap-4">
              <label htmlFor="message" className="font-barlow font-extralight text-xs sm:text-sm pt-2">
                Message<span className="text-red-500">*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="md:col-span-3 w-full border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-black resize-y"
              />
            </div>

            {/* NEWSLETTER */}

            <div className="grid md:grid-cols-4 gap-3 sm:gap-4 items-center">
              <label className="font-barlow font-extralight text-xs sm:text-sm">
                Receive newsletters<span className="text-red-500">*</span>
              </label>

              <div className="md:col-span-3 flex gap-6 text-xs sm:text-sm">

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="newsletter"
                    value="Yes"
                    checked={formData.newsletter === "Yes"}
                    onChange={handleChange}
                    required
                    className="accent-black"
                  />
                  Yes
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="newsletter"
                    value="No"
                    checked={formData.newsletter === "No"}
                    onChange={handleChange}
                    className="accent-black"
                  />
                  No
                </label>

              </div>
            </div>

            {/* SUCCESS MESSAGE */}

            {status === "success" && (
              <p role="status" className="text-sm text-green-700">
                Thank you! Your enquiry has been sent successfully.
              </p>
            )}

            {/* ERROR MESSAGE */}

            {status === "error" && (
              <p role="alert" className="text-sm text-red-600">
                Unable to send your enquiry. Please check your form configuration and try again.
              </p>
            )}

            {/* SUBMIT BUTTON */}

            <div className="md:ml-[25%] pt-2">
              <button
                type="submit"
                disabled={status === "loading"}
                className="font-barlow font-extralight bg-black text-white px-6 py-3 tracking-[0.3em] text-[10px] sm:text-xs uppercase hover:bg-gray-800 transition disabled:opacity-50"
              >
                {status === "loading" ? "Sending..." : "Send Enquiry"}
              </button>
            </div>

          </form>
        </div>
      </section>

      {/* INFORMATION SECTION */}

      <section className="py-6 sm:py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">

          <div className="h-px bg-gray-200 w-full mb-6" />

          <p className="font-barlow font-extralight text-[11px] sm:text-xs text-gray-500 mb-3">
            * denotes required fields
          </p>

          <p className="font-barlow font-extralight text-xs sm:text-sm text-gray-500 leading-relaxed max-w-3xl">
            In order to respond to your enquiry, we will process the personal data
            you have supplied in accordance with our privacy policy (available on
            request). You can unsubscribe or change your preferences at any time
            by clicking the link in our emails.
          </p>

        </div>
      </section>

      {/* FOOTER */}

      <div className="border-t border-[#ebebeb] mx-4 sm:mx-6 md:mx-8 lg:mx-12" />

      <section className="bg-white py-4 sm:py-5 px-4 sm:px-6 md:px-8 lg:px-12 space-y-3">

        <h5 className="font-barlow font-extralight text-[11px] sm:text-xs text-[#737373]">
          Manage Cookies
        </h5>

        <div className="flex flex-col md:flex-row justify-between gap-2 text-[#737373] text-[11px] sm:text-xs">

          <h5 className="font-barlow font-extralight">
            COPYRIGHT © 2025 GEMINI ARTS
          </h5>

          <h5 className="font-barlow font-extralight">
            SITE BY R
          </h5>

        </div>

        <div className="flex justify-center md:justify-start gap-5 pt-2">
          {/* Social media icons */}
        </div>

      </section>
    </>
  );
}

export default Contact;


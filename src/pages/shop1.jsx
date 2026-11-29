import { useState } from "react";
import paintingCategoryImage from "../images/mum-child.jpg";
// =====================================================
// PAINTINGS COLLECTION — 50 ARTWORKS
// Replace the sample details and image paths with the
// actual Gemini Arts Gallery artwork information.
// =====================================================

const paintings = Array.from({ length: 50 }, (_, index) => {
  const number = index + 1;

  return {
    id: number,
    name: `Painting ${String(number).padStart(2, "0")}`,
    artist: "Artist Name",
    medium: "Mixed Media on Canvas",
    dimensions: "To be updated",
    year: "2025",
    price: "Price on request",
    image: `/images/painting-${number}.jpg`,
    description:
      "Discover this artwork from the Gemini Arts Gallery collection. Contact the gallery for more information about this painting."
  };
});

export default function Shop() {
  const [showPaintings, setShowPaintings] = useState(false);
  const [selectedPainting, setSelectedPainting] = useState(null);

  const openPaintings = () => {
    setShowPaintings(true);
    setSelectedPainting(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToShop = () => {
    setShowPaintings(false);
    setSelectedPainting(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="bg-white text-black min-h-screen font-barlow">

      {/* ================= SHOP HEADER ================= */}

      <section className="text-center px-4 py-12 sm:py-16 md:py-20">

        <p className="uppercase tracking-[0.3em] text-xs mb-4">
          Gemini Arts Gallery
        </p>

        <h1 className="uppercase text-3xl sm:text-4xl md:text-6xl font-light tracking-wide">
          The Art Shop
        </h1>



      </section>

      {/* ================= PAINTINGS CATEGORY ================= */}

      {!showPaintings && (

        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">

          <button
            type="button"
            onClick={openPaintings}
            className="block w-full text-left group"
          >

            <div className="aspect-[4/5] sm:aspect-[16/9] overflow-hidden bg-gray-100">

              <img
                src= {paintingCategoryImage}
                alt="Gemini Arts Gallery painting collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

            </div>

            <div className="text-center mt-7">

              <h2 className="uppercase text-3xl sm:text-4xl font-light tracking-[0.2em]">
                Paintings
              </h2>

            
              <span className="inline-block mt-5 border border-black px-8 py-3 uppercase text-xs tracking-widest group-hover:bg-black group-hover:text-white transition">
                Explore Paintings
              </span>

            </div>

          </button>

        </section>

      )}

      {/* ================= PAINTINGS COLLECTION ================= */}

      {showPaintings && (

        <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-20">

          <button
            type="button"
            onClick={backToShop}
            className="text-xs uppercase tracking-widest border-b border-black pb-1 mb-10"
          >
            ← Back to Shop
          </button>

          <div className="text-center mb-12">

            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-3">
              Gemini Arts Gallery
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl uppercase font-light tracking-widest">
              Paintings
            </h2>

            <p className="text-sm text-gray-500 mt-3">
              Explore our collection of 50 paintings.
            </p>

          </div>

          {/* PAINTINGS GRID */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">

            {paintings.map((painting) => (

              <article key={painting.id}>

                <button
                  type="button"
                  onClick={() => setSelectedPainting(painting)}
                  className="w-full text-left group"
                >

                  <div className="aspect-[4/5] overflow-hidden bg-gray-100">

                    <img
                      src={painting.image}
                      alt={painting.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                  </div>

                  <div className="pt-5">

                    <p className="text-xs uppercase tracking-widest text-gray-500">
                      {painting.artist}
                    </p>

                    <h3 className="text-xl font-light mt-2">
                      {painting.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      {painting.medium} · {painting.year}
                    </p>

                    <p className="text-sm font-medium mt-3">
                      {painting.price}
                    </p>

                    <p className="text-xs uppercase tracking-widest underline underline-offset-4 mt-4">
                      View details
                    </p>

                  </div>

                </button>

              </article>

            ))}

          </div>

        </section>

      )}

      {/* ================= PAINTING DETAILS MODAL ================= */}

      {selectedPainting && (

        <div
          className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4"
          onClick={() => setSelectedPainting(null)}
        >

          <div
            className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              onClick={() => setSelectedPainting(null)}
              className="absolute top-3 right-4 z-10 text-3xl bg-white rounded-full w-10 h-10"
              aria-label="Close painting details"
            >
              ×
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">

              <div className="bg-gray-100 min-h-[300px]">

                <img
                  src={selectedPainting.image}
                  alt={selectedPainting.name}
                  className="w-full h-full object-cover"
                />

              </div>

              <div className="p-6 sm:p-10 flex flex-col justify-center">

                <p className="text-xs uppercase tracking-widest text-gray-500">
                  {selectedPainting.artist}
                </p>

                <h2 className="text-3xl font-light mt-3">
                  {selectedPainting.name}
                </h2>

                <p className="text-sm text-gray-600 leading-relaxed mt-6">
                  {selectedPainting.description}
                </p>

                <div className="border-t border-gray-200 mt-7 pt-5 space-y-3 text-sm">

                  <p>
                    <span className="text-gray-500">Medium: </span>
                    {selectedPainting.medium}
                  </p>

                  <p>
                    <span className="text-gray-500">Dimensions: </span>
                    {selectedPainting.dimensions}
                  </p>

                  <p>
                    <span className="text-gray-500">Year: </span>
                    {selectedPainting.year}
                  </p>

                </div>

                <p className="text-xl font-medium mt-7">
                  {selectedPainting.price}
                </p>

                <a
                  href={`mailto:geminiartsgallery@gmail.com?subject=${encodeURIComponent(
                    `Enquiry about ${selectedPainting.name}`
                  )}&body=${encodeURIComponent(
                    `Hello Gemini Arts Gallery, I am interested in ${selectedPainting.name}. Please provide more information about this artwork.`
                  )}`}
                  className="mt-6 bg-black text-white text-center uppercase tracking-widest text-xs py-4 px-6 hover:bg-gray-800 transition"
                >
                  Enquire about painting
                </a>

              </div>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}

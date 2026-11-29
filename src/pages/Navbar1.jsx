import { Link } from "react-router-dom";
import { useState } from "react";



export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 w-full z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            
            {/* Logo */}
            <h1 className="font-display uppercase text-[22px] md:text-[25px] lg:text-[30px] xl:text-[36px] 2xl:text-[42px]  text-black tracking-wide">
              Gemini Arts
            </h1>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {["Home", "About", "Artists", "Exhibitions", "Contact", "Shop"].map(
                (item, index) => (
                  <Link
                    key={index}
                    to={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                    className="text-black uppercase text-[16px] font-extralight font-barlow hover:opacity-60 transition duration-300"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>

            {/* Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-black text-3xl focus:outline-none transition duration-300"
              >
                {isOpen ? "✖" : "☰"}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 🔥 Transparent Overlay Menu */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-lg flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center space-y-8 text-white text-xl uppercase font-light tracking-widest">
          
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Artists", path: "/artists" },
            { name: "Exhibitions", path: "/exhibitions" },
            { name: "Contact", path: "/contact" },
            { name: "Shop", path: "/shop" },
          ].map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`transform transition-all duration-700 ${
                isOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
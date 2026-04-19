import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="flex flex-col md:flex-row min-h-screen pt-16"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      {/* Left — photo */}
      <div className="w-full md:w-[45%] relative overflow-hidden min-h-[50vh] md:min-h-screen">
        <Image
          src="/image/homepage/hero-section.JPG"
          alt="Anmol Choudhary"
          fill
          priority
          className="object-cover object-top grayscale"
        />
      </div>

      {/* Right — text */}
      <div
        className="w-full md:w-[55%] flex flex-col justify-center px-12 md:px-16 py-16 md:py-0 relative"
        style={{ backgroundColor: "#2a2a2a" }}
      >
        {/* Horizontal rule */}
        <div
          className="hidden md:block absolute top-1/3 right-0 left-1/3"
          style={{ height: "1px", backgroundColor: "#555" }}
        />

        <h1
          className="text-7xl md:text-8xl font-extrabold leading-none mb-10"
          style={{ lineHeight: 1.05 }}
        >
          My
          <br />
          Strategy
        </h1>

        <p className="text-sm text-gray-400 max-w-md mb-10 leading-relaxed">
          I specialize in building scalable digital platforms that transform complex technical challenges into seamless user experiences. From launching product from scratch to scaling qualified leads by 100x, I bridge the gap between business vision and engineering execution.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="#about"
            className="px-7 py-3 text-sm font-semibold border border-white text-white hover:bg-white hover:text-black transition-colors"
          >
            Explore Now
          </a>

          <button className="flex items-center gap-3 text-white text-sm hover:opacity-70 transition-opacity">
            <span className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white ml-0.5">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </span>
            Play Video
          </button>
        </div>
      </div>
    </section>
  );
}

// Page 10 — Thank You

export default function ThankYouSection() {
  const paragraphs = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa",
  ];

  return (
    <section
      id="thankyou"
      className="flex flex-col md:flex-row min-h-screen"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      {/* Left — text */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-12 md:px-16 py-16 md:py-0">
        <h2 className="text-6xl md:text-7xl font-bold mb-3">Thank You</h2>
        <div className="w-14 h-0.5 mb-10" style={{ backgroundColor: "#777" }} />

        <div className="flex flex-col gap-8">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-sm text-gray-400 leading-relaxed max-w-md">
              {p}
            </p>
          ))}
        </div>
      </div>

      {/* Right — beach/mountain image */}
      <div
        className="w-full md:w-1/2 min-h-[50vh] relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #c8c8c8 0%, #888 30%, #555 60%, #1a1a1a 100%)",
        }}
      >
        {/* Wave-like lines */}
        <div className="absolute bottom-0 left-0 right-0 opacity-20">
          {Array.from({ length: 8 }).map((_, i) => (
            <svg
              key={i}
              viewBox="0 0 400 20"
              className="w-full"
              style={{ marginBottom: `-${i}px` }}
            >
              <path
                d={`M0 10 Q100 ${i % 2 === 0 ? 0 : 20} 200 10 Q300 ${
                  i % 2 === 0 ? 20 : 0
                } 400 10`}
                className="stroke-gray-400 fill-none stroke-1"
              />
            </svg>
          ))}
        </div>

        {/* Mountain silhouette */}
        <div className="absolute inset-0 flex items-end justify-center opacity-25">
          <svg viewBox="0 0 400 200" className="w-full fill-gray-700">
            <polygon points="0,200 150,50 300,120 400,30 400,200" />
          </svg>
        </div>

        {/* Footer credit */}
        <div className="absolute bottom-6 left-0 right-0 text-center">
          <p className="text-xs text-gray-500">Anmol Choudhary © 2024</p>
        </div>
      </div>
    </section>
  );
}

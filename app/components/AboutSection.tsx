// Page 3 — three full-width images + About Me with Vision/Mission columns

const imageBgs = [
  "linear-gradient(135deg, #444 0%, #1a1a1a 100%)",
  "linear-gradient(135deg, #333 0%, #111 60%, #222 100%)",
  "linear-gradient(135deg, #555 0%, #1c1c1c 100%)",
];

export default function AboutSection() {
  return (
    <section id="about-me" style={{ backgroundColor: "#2a2a2a" }}>
      {/* Three images row */}
      <div className="grid grid-cols-3 h-56 md:h-80">
        {imageBgs.map((bg, i) => (
          <div
            key={i}
            className="relative overflow-hidden"
            style={{ background: bg }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
                backgroundSize: "10px 10px",
              }}
            />
          </div>
        ))}
      </div>

      {/* About Me + columns */}
      <div className="flex flex-col md:flex-row items-start gap-12 px-12 md:px-16 py-16 md:py-20">
        <div className="md:w-1/3">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            About Me
          </h2>
          <div className="w-12 h-0.5 mt-4" style={{ backgroundColor: "#777" }} />
        </div>

        <div className="md:w-1/3">
          <h3 className="text-base font-semibold mb-3">My Vision</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo
          </p>
        </div>

        <div className="md:w-1/3">
          <h3 className="text-base font-semibold mb-3">My Mission</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo
          </p>
        </div>
      </div>
    </section>
  );
}

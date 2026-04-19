// Page 5 — My Mission: numbered list left, 2x2 photo grid right

const missionItems = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
];

const photoBgs = [
  "linear-gradient(135deg, #555 0%, #111 100%)",
  "linear-gradient(180deg, #3a3a3a 0%, #0e0e0e 100%)",
  "linear-gradient(135deg, #222 0%, #444 100%)",
  "linear-gradient(180deg, #1a1a1a 0%, #444 100%)",
];

export default function MissionSection() {
  return (
    <section
      id="mission"
      className="flex flex-col md:flex-row min-h-screen"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      {/* Left — numbered list */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-12 md:px-16 py-16 md:py-0">
        <h2 className="text-5xl md:text-6xl font-bold mb-3">My Mission</h2>
        <div className="w-16 h-0.5 mb-10" style={{ backgroundColor: "#777" }} />

        <div className="flex flex-col gap-8">
          {missionItems.map((text, i) => (
            <div key={i} className="flex gap-6 items-start">
              <span
                className="text-4xl font-bold shrink-0 leading-none"
                style={{ color: "#fff" }}
              >
                {String(i + 1).padStart(2, "0")}.
              </span>
              <p className="text-sm text-gray-400 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right — 2x2 photo grid */}
      <div className="w-full md:w-1/2 grid grid-cols-2 min-h-[50vh] md:min-h-screen">
        {photoBgs.map((bg, i) => (
          <div
            key={i}
            className="relative overflow-hidden"
            style={{ background: bg }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, #fff 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

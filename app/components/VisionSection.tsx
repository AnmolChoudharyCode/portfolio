// Page 4 — My Vision with two stacked images left, numbered list right

export default function VisionSection() {
  const items = [
    {
      num: "01.",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit",
    },
    {
      num: "02.",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit",
    },
  ];

  return (
    <section
      id="vision"
      className="flex flex-col md:flex-row min-h-screen"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      {/* Left — two stacked images */}
      <div className="w-full md:w-[55%] grid grid-cols-2 grid-rows-1 md:grid-cols-[1fr_1.2fr] min-h-[50vh] md:min-h-screen">
        <div
          className="relative"
          style={{
            background: "linear-gradient(180deg, #3a3a3a 0%, #111 100%)",
          }}
        >
          {/* Lattice overlay */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, #aaa 0, #aaa 1px, transparent 0, transparent 30px), repeating-linear-gradient(90deg, #aaa 0, #aaa 1px, transparent 0, transparent 30px)",
            }}
          />
        </div>
        <div
          className="relative"
          style={{
            background: "linear-gradient(135deg, #2e2e2e 0%, #0e0e0e 100%)",
          }}
        >
          {/* Binocular-like circle shape */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-24 h-24 rounded-full border-4 border-gray-400" />
          </div>
        </div>
      </div>

      {/* Right — text */}
      <div className="w-full md:w-[45%] flex flex-col justify-center px-12 md:px-14 py-16 md:py-0">
        <h2 className="text-5xl md:text-6xl font-bold mb-3">My Vision</h2>
        <div className="w-16 h-0.5 mb-12" style={{ backgroundColor: "#777" }} />

        <div className="flex flex-col gap-10">
          {items.map((item) => (
            <div key={item.num} className="flex gap-6">
              <span
                className="text-5xl font-bold shrink-0"
                style={{ color: "#fff", lineHeight: 1 }}
              >
                {item.num}
              </span>
              <p className="text-sm text-gray-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

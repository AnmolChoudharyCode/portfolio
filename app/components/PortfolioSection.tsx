// Page 8 — My Portfolio: large staircase image left, tree image + text right

export default function PortfolioSection() {
  return (
    <section
      id="my-portfolio"
      className="flex flex-col md:flex-row min-h-screen"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      {/* Left — large image (stairs) */}
      <div
        className="w-full md:w-[48%] min-h-[50vh] relative overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #888 0%, #1a1a1a 80%)",
          margin: "20px 0 20px 20px",
        }}
      >
        {/* Staircase-like lines */}
        <div className="absolute inset-0 flex flex-col justify-end gap-0 opacity-20">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="border-t border-gray-400"
              style={{ height: `${(i + 1) * 3}px` }}
            />
          ))}
        </div>
      </div>

      {/* Right — small image + text */}
      <div className="w-full md:w-[52%] flex flex-col">
        {/* Small image (tree) */}
        <div
          className="w-full h-48 md:h-56 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #e0e0e0 0%, #aaa 100%)",
            marginTop: "20px",
            marginRight: "20px",
          }}
        >
          {/* Branch-like decorative */}
          <div className="absolute inset-0 flex items-end justify-center pb-4 opacity-15">
            <svg viewBox="0 0 200 180" className="w-48 h-auto stroke-gray-900 fill-none stroke-2">
              <line x1="100" y1="180" x2="100" y2="60" />
              <line x1="100" y1="100" x2="60" y2="40" />
              <line x1="100" y1="80" x2="140" y2="20" />
              <line x1="100" y1="90" x2="70" y2="60" />
              <line x1="100" y1="70" x2="130" y2="45" />
            </svg>
          </div>
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center flex-1 px-12 md:px-14 py-10 md:py-0 md:mr-6">
          <h2 className="text-5xl md:text-6xl font-bold mb-3">My Portfolio</h2>
          <div className="w-14 h-0.5 mb-6" style={{ backgroundColor: "#777" }} />
          <p className="text-sm text-gray-400 leading-relaxed max-w-md">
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

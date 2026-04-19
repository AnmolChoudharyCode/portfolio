// Page 6 — My Favorite Portfolio: centered heading, two cards

const cards = [
  {
    title: "Portfolio 01",
    bg: "linear-gradient(135deg, #555 0%, #1a1a1a 100%)",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo",
  },
  {
    title: "Portfolio 02",
    bg: "linear-gradient(135deg, #333 0%, #0e0e0e 100%)",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo",
  },
];

export default function FavoritePortfolioSection() {
  return (
    <section
      id="portfolio"
      className="px-12 md:px-16 py-20 md:py-24"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      {/* Heading */}
      <div className="text-center mb-4">
        <h2 className="text-5xl md:text-6xl font-bold">My Favorite Portfolio</h2>
        <div
          className="w-20 h-0.5 mx-auto mt-4"
          style={{ backgroundColor: "#777" }}
        />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
        {cards.map((card) => (
          <div key={card.title} className="flex flex-col">
            {/* Image */}
            <div
              className="w-full h-56 md:h-64 relative overflow-hidden"
              style={{ background: card.bg }}
            >
              {/* Road / landscape lines */}
              <div className="absolute inset-0 flex flex-col justify-end opacity-20">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="border-t border-gray-500"
                    style={{ marginBottom: `${i * 8}px` }}
                  />
                ))}
              </div>
            </div>
            {/* Caption */}
            <div className="text-center mt-6">
              <h3 className="text-base font-bold mb-3">{card.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed max-w-lg mx-auto">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

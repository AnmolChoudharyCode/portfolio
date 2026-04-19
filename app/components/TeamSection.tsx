// Page 7 — Meet My Team

const members = [
  { name: "Brigitte Schwartz", bg: "linear-gradient(135deg, #777 0%, #2a2a2a 100%)" },
  { name: "Alfredo Torres",    bg: "linear-gradient(180deg, #555 0%, #111 100%)" },
  { name: "Adora Montminy",   bg: "linear-gradient(135deg, #444 0%, #1a1a1a 100%)" },
  { name: "Daniel Gallego",   bg: "linear-gradient(180deg, #666 0%, #1c1c1c 100%)" },
];

const bio =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim";

export default function TeamSection() {
  return (
    <section
      id="team"
      className="px-12 md:px-16 py-20 md:py-24"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      <div className="text-center mb-4">
        <h2 className="text-5xl md:text-6xl font-bold">Meet My Team</h2>
        <div
          className="w-16 h-0.5 mx-auto mt-4"
          style={{ backgroundColor: "#777" }}
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-14">
        {members.map((member, i) => (
          <div key={member.name} className="flex flex-col items-center text-center">
            {/* Avatar */}
            <div
              className="w-full aspect-[3/4] relative overflow-hidden mb-5"
              style={{ background: member.bg, maxWidth: "240px" }}
            >
              <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-25">
                <svg viewBox="0 0 80 120" className="w-20 fill-gray-400">
                  <ellipse cx="40" cy="25" rx="18" ry="22" />
                  <path d="M10 70 Q20 48 40 50 Q60 48 70 70 L75 120 H5 Z" />
                </svg>
              </div>
            </div>
            <h3 className="text-sm font-bold mb-2">{member.name}</h3>
            <p className="text-xs text-gray-400 leading-relaxed max-w-[180px]">
              {bio}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

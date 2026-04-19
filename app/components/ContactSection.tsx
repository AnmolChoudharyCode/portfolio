// Page 9 — My Contact

const contactItems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
      </svg>
    ),
    text: "+123-456-7890",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
        <circle cx="12" cy="12" r="10" className="stroke-white fill-none stroke-2" />
        <line x1="2" y1="12" x2="22" y2="12" className="stroke-white stroke-2" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" className="stroke-white fill-none stroke-2" />
      </svg>
    ),
    text: "www.reallygreatsite.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
    text: "hello@reallygreatsite.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
    text: "123 Anywhere ST., Any City, ST 12345",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="flex flex-col md:flex-row min-h-screen"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      {/* Left — building image */}
      <div
        className="w-full md:w-1/2 min-h-[50vh] relative overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #bbb 0%, #444 40%, #1a1a1a 100%)",
        }}
      >
        {/* Glass building lines */}
        <div className="absolute inset-0 opacity-15">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="absolute border-l border-gray-500"
              style={{ left: `${i * 10}%`, top: 0, bottom: 0 }}
            />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="absolute border-t border-gray-500"
              style={{ top: `${i * 6.5}%`, left: 0, right: 0 }}
            />
          ))}
        </div>
      </div>

      {/* Right — contact info */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-12 md:px-16 py-16 md:py-0">
        <h2 className="text-5xl md:text-6xl font-bold mb-3">My Contact</h2>
        <div className="w-14 h-0.5 mb-8" style={{ backgroundColor: "#777" }} />

        <p className="text-sm text-gray-400 leading-relaxed mb-10 max-w-md">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
          ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
          voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
          sint occaecat
        </p>

        <div className="flex flex-col gap-5">
          {contactItems.map((item) => (
            <div key={item.text} className="flex items-center gap-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: "#3a3a3a" }}
              >
                {item.icon}
              </div>
              <span className="text-sm text-gray-200">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

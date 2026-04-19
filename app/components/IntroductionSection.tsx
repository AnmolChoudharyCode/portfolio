import Image from "next/image";

export default function IntroductionSection() {
  return (
    <section
      id="about"
      className="flex flex-col md:flex-row min-h-screen"
      style={{ backgroundColor: "#2a2a2a" }}
    >
      {/* Left — text */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-12 md:px-16 py-16 md:py-24">
        <h2 className="text-5xl md:text-6xl font-bold mb-4">Introduction</h2>
        <div
          className="w-16 h-0.5 mb-8"
          style={{ backgroundColor: "#777" }}
        />
        <p className="text-sm text-gray-400 leading-relaxed mb-10 max-w-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
          ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
          voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
          sint occaecat cupidatat non proident, sunt in culpa qui officia
          deserunt
        </p>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-base font-semibold mb-3">About Me</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-3">About Portfolio</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo
            </p>
          </div>
        </div>
      </div>

      {/* Right — image */}
      <div className="w-full md:w-1/2 min-h-[50vh] md:min-h-screen relative overflow-hidden">
        <Image
          src="/image/homepage/intro-section.JPG"
          alt="Introduction"
          fill
          className="object-cover grayscale"
          style={{ objectPosition: "center 20%" }}
        />
      </div>
    </section>
  );
}

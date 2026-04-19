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
          I am a Product Manager who bridges the gap between complex engineering and high-level business strategy. Coming from an Indian Air Force family, I spent my childhood moving across different parts of India, which made me highly versatile and adept at connecting with people from all walks of life. This background, combined with a Computer Engineering degree and an MBA, allows me to craft customer-centric Go-To-Market (GTM) strategies that are both visionary and technically feasible. As a Product Manager with a Computer Engineering background and an MBA from IIM Mumbai, I specialize in the intersection of business logic and technical architecture. I have a proven track record of building high impact platforms and driving growth, such as scaling leads by 40x through data driven roadmaps. My goal is to help organizations bridge the communication gap between stakeholders and engineering teams to deliver scalable, efficient digital solutions.
        </p>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-base font-semibold mb-3">About</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              I am a product leader who thrives on solving complex problems with code and strategy. With experience at firms like JM Financial and TCS, I have managed the full product lifecycle for everything from internal CRMs to global treasury systems.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold mb-3">Project Domains</h3>
            <ul className="text-sm text-gray-400 leading-relaxed space-y-2">
              {[
                "Fintech, e-commerce and consulting",
                "Growth & Martech Transformation",
                "Digital Onboarding Platform",
                "Customer Relationship Management",
                "AI, workflow automation, agentic AI",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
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

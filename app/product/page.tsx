import Navbar from "../components/Navbar";

const posts = [
  {
    id: 1,
    category: "Design",
    date: "April 10, 2024",
    title: "The Art of Minimalist Design",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    readTime: "5 min read",
    bg: "linear-gradient(135deg, #555 0%, #1a1a1a 100%)",
  },
  {
    id: 2,
    category: "Photography",
    date: "March 28, 2024",
    title: "Capturing Light in Black & White",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    readTime: "4 min read",
    bg: "linear-gradient(180deg, #3a3a3a 0%, #111 100%)",
  },
  {
    id: 3,
    category: "Process",
    date: "March 15, 2024",
    title: "My Creative Workflow & Tools",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    readTime: "6 min read",
    bg: "linear-gradient(135deg, #444 0%, #0e0e0e 100%)",
  },
  {
    id: 4,
    category: "Inspiration",
    date: "February 22, 2024",
    title: "Finding Beauty in Urban Architecture",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    readTime: "3 min read",
    bg: "linear-gradient(160deg, #666 0%, #1c1c1c 100%)",
  },
  {
    id: 5,
    category: "Design",
    date: "February 8, 2024",
    title: "Typography as a Design Element",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    readTime: "7 min read",
    bg: "linear-gradient(135deg, #333 0%, #111 100%)",
  },
  {
    id: 6,
    category: "Photography",
    date: "January 30, 2024",
    title: "Landscape Photography in Monochrome",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    readTime: "5 min read",
    bg: "linear-gradient(180deg, #4a4a4a 0%, #111 100%)",
  },
];

export default function ProductPage() {
  return (
    <>
      <Navbar />
      <main
        className="min-h-screen pt-24 pb-20 px-8 md:px-16"
        style={{ backgroundColor: "#2a2a2a" }}
      >
        {/* Page header */}
        <div className="mb-14">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-4">Blog</h1>
          <div className="w-16 h-0.5" style={{ backgroundColor: "#777" }} />
          <p className="mt-6 text-sm text-gray-400 max-w-lg leading-relaxed">
            Thoughts on design, photography, and the creative process. A space
            to share ideas, techniques, and inspiration.
          </p>
        </div>

        {/* Featured post */}
        <div
          className="flex flex-col md:flex-row gap-0 mb-16 overflow-hidden"
          style={{ border: "1px solid #3a3a3a" }}
        >
          {/* Image */}
          <div
            className="w-full md:w-1/2 h-64 md:h-auto relative"
            style={{ background: posts[0].bg, minHeight: "280px" }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
                backgroundSize: "12px 12px",
              }}
            />
            <span
              className="absolute top-4 left-4 text-xs font-semibold px-3 py-1"
              style={{ backgroundColor: "#fff", color: "#111" }}
            >
              Featured
            </span>
          </div>
          {/* Text */}
          <div
            className="w-full md:w-1/2 flex flex-col justify-center px-10 py-10"
            style={{ backgroundColor: "#222" }}
          >
            <span className="text-xs text-gray-500 uppercase tracking-widest mb-3">
              {posts[0].category} · {posts[0].date}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              {posts[0].title}
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              {posts[0].excerpt}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">{posts[0].readTime}</span>
              <button className="text-sm font-semibold border border-white px-5 py-2 hover:bg-white hover:text-black transition-colors">
                Read More
              </button>
            </div>
          </div>
        </div>

        {/* Post grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(1).map((post) => (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden cursor-pointer group"
              style={{ border: "1px solid #3a3a3a" }}
            >
              {/* Thumbnail */}
              <div
                className="w-full h-48 relative overflow-hidden"
                style={{ background: post.bg }}
              >
                <div
                  className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 50% 50%, #fff 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />
              </div>
              {/* Body */}
              <div
                className="flex flex-col flex-1 p-6"
                style={{ backgroundColor: "#222" }}
              >
                <span className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                  {post.category} · {post.date}
                </span>
                <h3 className="text-lg font-bold mb-3 leading-snug group-hover:opacity-70 transition-opacity">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-5">
                  <span className="text-xs text-gray-500">{post.readTime}</span>
                  <span className="text-xs font-semibold text-white hover:opacity-70 transition-opacity">
                    Read More →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

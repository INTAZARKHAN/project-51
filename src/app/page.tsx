export default function HomePage() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      {/* Left Content */}
      <div>
        <h2 className="text-4xl font-bold mb-4">
          Welcome to <span className="text-blue-600">Intazar Khan</span> Portfolio
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Explore my <a href="/services" className="text-blue-600">Services</a>, check
          out the <a href="/portfolio" className="text-blue-600">Portfolio</a>, learn more
          <a href="/about" className="text-blue-600"> About</a> me, or{" "}
          <a href="/contact" className="text-blue-600">Contact</a> directly.
        </p>
        <a
          href="/services"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Get Started →
        </a>
      </div>

      {/* Right Image */}
      <div className="flex justify-center">
        <img
          src="https://images.unsplash.com/photo-1599058917212-d750089bc03f"
          alt="Exercising"
          className="rounded-2xl shadow-lg max-h-80 object-cover"
        />
      </div>
    </section>
  );
}

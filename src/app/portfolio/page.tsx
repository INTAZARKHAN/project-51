export default function PortfolioPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Portfolio Highlights</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 border rounded-lg shadow hover:shadow-lg transition">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Project 1"
            className="rounded-lg mb-3"
          />
          <h3 className="font-semibold text-lg">Corporate Platform</h3>
          <p className="text-gray-700 text-sm">A robust enterprise-level web solution.</p>
        </div>
        <div className="p-4 border rounded-lg shadow hover:shadow-lg transition">
          <img
            src="https://images.unsplash.com/photo-1506765515384-028b60a970df"
            alt="Project 2"
            className="rounded-lg mb-3"
          />
          <h3 className="font-semibold text-lg">E-Commerce Suite</h3>
          <p className="text-gray-700 text-sm">Dynamic shopping experience with speed and trust.</p>
        </div>
      </div>
    </section>
  );
}

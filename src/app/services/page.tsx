export default function ServicesPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">Web Development</h3>
          <p className="text-gray-700">Scalable, modern, and efficient web applications.</p>
        </div>
        <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">UI/UX Design</h3>
          <p className="text-gray-700">Intuitive interfaces that enhance user experience.</p>
        </div>
        <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">Consulting</h3>
          <p className="text-gray-700">Strategic insights for digital transformation.</p>
        </div>
      </div>
    </section>
  );
}

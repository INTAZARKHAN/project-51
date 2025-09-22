export default function ContactPage() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h2>
      <p className="text-gray-700 mb-6">
        We would love to hear from you. Reach us via the following channels:
      </p>
      <div className="space-y-3">
        <p>📧 Email: <span className="text-blue-600">abbasnafees682@gmail.com</span></p>
        <p>📞 Phone: <span className="text-blue-600">+92 345 5620621</span></p>
      </div>
      <form className="mt-6 grid gap-4 max-w-md">
        <input
          type="email"
          placeholder="Your Email"
          className="px-4 py-2 border rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="px-4 py-2 border rounded-lg"
          rows={4}
        />
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Send Message
        </button>
      </form>
    </section>
  );
}

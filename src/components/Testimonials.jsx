"use client";
import testimonials from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-green-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold uppercase tracking-wide">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mt-2">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Our customers love our plants and services. See what they have to
            say!
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition text-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-green-900">
                {item.name}
              </h3>
              <p className="text-gray-600 mt-2">{item.feedback}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

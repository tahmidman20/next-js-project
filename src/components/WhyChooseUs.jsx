"use client";
import whyChooseUsData from "@/data/whyChooseUs";

export default function WhyChooseUs() {
  return (
    <section className="bg-green-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold uppercase tracking-wide">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mt-2">
            Why People Trust Our Nursery
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            We are committed to providing high-quality plants, expert guidance,
            and eco-friendly solutions to help you grow green and live clean.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUsData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-green-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import plantCategories from "@/data/plantCategories";

export default function OurPlants() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold uppercase tracking-wide">
            Our Plants
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mt-2">
            Explore Our Plant Collection
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            From indoor greenery to outdoor garden plants, we offer a wide range
            of healthy and well-nurtured plants to suit every space.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {plantCategories.map((plant) => (
            <div
              key={plant.id}
              className="group bg-green-50 rounded-2xl p-6 text-center hover:shadow-lg transition"
            >
              <img
                src={plant.image}
                alt={plant.title}
                className="h-40 w-full object-cover rounded-xl mb-4 group-hover:scale-105 transition"
              />
              <h3 className="text-xl font-semibold text-green-900">
                {plant.title}
              </h3>
              <p className="text-gray-600 mt-2">{plant.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

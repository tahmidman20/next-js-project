"use client";
import plants from "@/data/plants";
import Link from "next/link";

export default function FeaturedPlants() {
  const featured = plants.slice(0, 4);

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold uppercase tracking-wide">
            Featured Plants
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mt-2">
            Hand-picked Top Plants
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Explore our top-selected plants, perfect for your home and garden.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {featured.map((plant) => (
            <Link key={plant.id} href={`/plants/${plant.id}`}>
              <div className="bg-green-50 rounded-2xl p-4 shadow-sm hover:shadow-lg transition cursor-pointer">
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="h-48 w-full object-cover rounded-xl mb-4"
                />
                <h3 className="text-lg font-semibold text-green-900">
                  {plant.name}
                </h3>
                <p className="text-gray-600">{plant.category}</p>
                <p className="text-green-700 font-semibold mt-2">
                  ৳{plant.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

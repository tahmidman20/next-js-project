"use client";
import Link from "next/link";
import plants from "@/data/plants";

export default function AllPlantsPage() {
  return (
    <section className="bg-green-50 min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-semibold uppercase tracking-wide">
            Our Plants
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-green-900 mt-2">
            Explore All Plants
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Browse through our collection of 16 healthy and beautiful plants.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {plants.map((plant) => (
            <Link key={plant.id} href={`/plants/${plant.id}`}>
              <div className="bg-white rounded-2xl shadow-sm p-4 hover:shadow-lg transition cursor-pointer">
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

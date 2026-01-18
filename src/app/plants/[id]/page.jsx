"use client";
import { useParams, useRouter } from "next/navigation";
import plants from "@/data/plants";

export default function PlantDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const plantId = parseInt(params.id);

  const plant = plants.find((p) => p.id === plantId);

  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl text-red-500">Plant Not Found!</h1>
      </div>
    );
  }

  return (
    <section className="bg-green-50 min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-6">
        <button
          onClick={() => router.back()}
          className="mb-6 text-green-700 font-semibold hover:underline"
        >
          ← Back to All Plants
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <img
              src={plant.image}
              alt={plant.name}
              className="rounded-2xl w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 space-y-4">
            <h1 className="text-3xl font-bold text-green-900">{plant.name}</h1>
            <p className="text-gray-700">
              <span className="font-semibold">Category:</span> {plant.category}
            </p>
            <p className="text-green-700 font-semibold text-xl">
              Price: ৳{plant.price}
            </p>
            <p className="text-gray-600 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our
              plants are carefully nurtured to provide freshness, health, and
              beauty for your home and garden. Each plant is hand-selected and
              maintained to ensure maximum quality.
            </p>

            <button className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition mt-4">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

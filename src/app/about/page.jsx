import Link from "next/link";
import React from "react";

const About = () => {
  return (
    <section className="bg-green-50 py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img
            src="https://i.ibb.co.com/275Mxwg2/id-10.jpg"
            alt="Nursery Garden"
            className="rounded-2xl shadow-lg"
          />
        </div>

        <div className="space-y-6">
          <span className="text-green-600 font-semibold uppercase tracking-wide">
            About Our Nursery
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-green-900">
            Bringing Nature Closer to Your Home
          </h2>

          <p className="text-gray-700 leading-relaxed">
            Our nursery is dedicated to providing healthy, high-quality plants
            that help you create a greener and more peaceful environment. From
            indoor plants to outdoor garden essentials, we carefully nurture
            every plant with love and expertise.
          </p>

          <p className="text-gray-700 leading-relaxed">
            This website allows users to explore a wide range of plants, view
            detailed information, and securely manage plant listings through a
            protected admin area.
          </p>

          <ul className="space-y-2 text-gray-800">
            <li>🌱 Wide variety of indoor & outdoor plants</li>
            <li>🌿 Healthy, well-maintained greenery</li>
            <li>🪴 Easy browsing & detailed plant information</li>
            <li>🔒 Secure admin-only plant management</li>
          </ul>

          <Link
            href="/all-plants"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Explore Our Plants
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;

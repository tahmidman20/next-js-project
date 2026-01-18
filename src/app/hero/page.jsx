import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-28 flex flex-col-reverse md:flex-row items-center gap-12">
      <div className="flex-1 space-y-6">
        <span className="uppercase tracking-widest text-green-200 font-semibold">
          Welcome to Our Nursery
        </span>

        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Grow Green, <br />
          <span className="text-lime-300">Live Clean</span>
        </h1>

        <p className="text-lg text-green-100 max-w-xl">
          Discover healthy, beautiful plants that bring freshness and harmony to
          your home and garden. We nurture nature so you can enjoy a greener
          lifestyle.
        </p>

        <div className="flex gap-4">
          <Link
            href="/all-plants"
            className="bg-white text-green-700 font-semibold px-6 py-3 rounded-lg hover:bg-green-100 transition"
          >
            Explore Plants
          </Link>
        </div>
      </div>

      <div className="flex-1">
        <img
          src="https://i.ibb.co.com/C51sLc4b/5dfacf873a809244fd6e6cb6e0d4947b.jpg"
          alt="Green Nursery Plants"
          className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
        />
      </div>
    </div>
  );
};

export default Hero;

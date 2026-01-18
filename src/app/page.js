"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "./about/page";
import Hero from "./hero/page";
import OurPlants from "./our-plants/page";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedPlants from "@/components/FeaturedPlants";
import Testimonials from "@/components/Testimonials";
import Contact from "./contact/page";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative bg-gradient-to-r from-green-700 via-green-600 to-emerald-500 text-white">
          <Hero></Hero>
        </section>
        <About></About>
        <OurPlants></OurPlants>
        <WhyChooseUs></WhyChooseUs>
        <FeaturedPlants></FeaturedPlants>
        <Testimonials></Testimonials>
        <Contact></Contact>
      </main>
      <Footer />
    </>
  );
}

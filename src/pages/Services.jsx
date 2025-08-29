import React from "react";
import { Link } from "react-router-dom";


import ServicesSection from "../components/Services/Services";
import OurNumbers from "../components/OurNumbers/OurNumbers";
import FAQSection from "../components/FAQ/FAQSection";
import İnfoSection from "../components/İnfo/İnfoSection";
import AppointmentSection from "../components/Appointment/AppointmentSection";
import TestimonialSection from "../components/Testimonials/TestimonialsSection";

export default function Services() {
  return (
    <>
      <section className="mx-4 mt-6 md:mx-8 mb-24">
        <div
          className="
            max-w-[1200px] mx-auto
            relative overflow-hidden rounded-[32px]
            bg-[#e9eaff]
          "
        >
          <div className="pointer-events-none absolute -left-10 bottom-8 h-44 w-44 rounded-full bg-white/50 blur-2xl" />
          <div className="pointer-events-none absolute -right-8 bottom-6 h-48 w-48 rounded-full bg-white/50 blur-2xl" />

          <div className="relative flex flex-col items-center px-6 py-28 md:py-36 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-slate-900">
              Our Services
            </h1>

            <div className="mt-10">
              <div className="flex items-center justify-center gap-2 rounded-full bg-[#4753BF] px-7 py-3 text-sm md:text-base font-semibold text-white shadow-lg">
                <Link to="/" className="hover:underline">Home</Link>
                <span>/</span>
                <span>Services</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-16 md:mt-24">
        <ServicesSection showAll />
      </div>

      <OurNumbers />
      <FAQSection />
      <İnfoSection />
      <AppointmentSection />
      <TestimonialSection />
    </>
  );
}

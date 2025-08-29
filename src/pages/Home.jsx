// src/pages/home.jsx
import React from "react";
import Hero from "../components/Hero/Hero";
import AboutUs from "../components/About/About";
import ServicesSection from "../components/Services/Services";
import OurNumbers from "../components/OurNumbers/OurNumbers";
import FAQSection from "../components/FAQ/FAQSection";
import İnfoSection from "../components/İnfo/İnfoSection";
import AppointmentSection from "../components/Appointment/AppointmentSection";
import TestimonialSection from "../components/Testimonials/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutUs />
      <ServicesSection showAll={false} />
      <OurNumbers />
      <FAQSection />
      <İnfoSection />
      <AppointmentSection />
      <TestimonialSection />
    </>
  );
}

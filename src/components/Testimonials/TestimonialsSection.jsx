import React, { useRef } from "react";
import Slider from "react-slick";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { faStethoscope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Testimonials() {
  const sliderRef = useRef(null);

  const testimonials = [
    {
      name: "Monika Roy",
      role: "Dental Hygienist",
      image: "https://html.awaikenthemes.com/dispnsary/images/author-2.jpg",
      text:
        "My first appointment, but the staff was so welcoming. They took the time to listen to my concerns and made sure I felt comfortable.",
    },
    {
      name: "Albert Flores",
      role: "Senior Dentist",
      image: "https://html.awaikenthemes.com/dispnsary/images/author-1.jpg",
      text:
        "My first appointment, but the staff was so welcoming. They took the time to listen to my concerns and made sure I felt comfortable.",
    },
    {
      name: "Brooklyn Simmons",
      role: "Orthodontics",
      image: "https://html.awaikenthemes.com/dispnsary/images/author-3.jpg",
      text:
        "My first appointment, but the staff was so welcoming. They took the time to listen to my concerns and made sure I felt comfortable.",
    },
    {
      name: "Emma Watson",
      role: "Therapist",
      image: "https://html.awaikenthemes.com/dispnsary/images/author-3.jpg",
      text:
        "My first appointment, but the staff was so welcoming. They took the time to listen to my concerns and made sure I felt comfortable.",
    },
  ];

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 500,
    pauseOnHover: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,   
    centerPadding: "0px",
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 2, centerMode: false } },
      { breakpoint: 768,  settings: { slidesToShow: 1, centerMode: false } },
    ],
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 bg-white overflow-x-clip">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://html.awaikenthemes.com/dispnsary/images/testi-shape.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "contain",
          opacity: 0.5,
        }}
      />

      <div className="testimonials relative mx-auto max-w-6xl sm:max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-14">
          <div className="text-[rgb(71,83,191)] flex items-center justify-center space-x-3">
            <FontAwesomeIcon icon={faStethoscope} className="text-[18px] sm:text-[20px]" />
            <p className="text-[14px] sm:text-[16px] font-semibold">Testimonials</p>
          </div>

          <h2 className="mt-3 text-2xl sm:text-4xl md:text-5xl font-bold text-[#0B1030] leading-tight">
            Patient stories of care and <br className="hidden sm:block" />
            recovery
          </h2>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[17px] md:text-[18px] text-[#3C4162]">
            Discover inspiring stories of recovery and healing from those we’ve had the privilege to serve.
          </p>
        </div>

        <Slider ref={sliderRef} {...settings}>
          {testimonials.map((t, i) => (
            <div key={i} className="px-3 sm:px-4">
              <article className="h-full min-h-[280px] sm:min-h-[300px] md:min-h-[320px] rounded-[22px] sm:rounded-[26px] md:rounded-[28px] border border-[#E6E8F5] bg-white p-6 sm:p-8 md:p-10 shadow-lg">
                <div className="flex gap-1 text-indigo-600">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={18} className="sm:w-5 sm:h-5 fill-current" />
                  ))}
                </div>

                <p className="mt-4 sm:mt-5 md:mt-6 text-base sm:text-lg text-[#3C4162] leading-7 sm:leading-8">
                  {t.text}
                </p>
                <div className="my-6 sm:my-7 md:my-8 h-px w-full bg-[#ECEFF7]" />

                <div className="flex items-center gap-4 sm:gap-5">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-[50px] w-[50px] sm:h-[56px] sm:w-[56px] md:h-[60px] md:w-[60px] rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-base sm:text-lg text-[#0B1030]">{t.name}</div>
                    <div className="text-sm sm:text-base text-[#6C7092]">{t.role}</div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </Slider>

        <div className="mt-6 sm:mt-8 flex items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={() => sliderRef.current?.slickPrev()}
            className="h-[48px] w-[48px] sm:h-[56px] sm:w-[56px] md:h-[60px] md:w-[60px] rounded-full bg-white border border-[#E6E8F5] shadow-sm flex items-center justify-center hover:bg-indigo-50 transition"
          >
            <ChevronLeft size={24} className="sm:w-[28px] sm:h-[28px] md:w-[30px] md:h-[30px] text-indigo-600" />
          </button>
          <button
            onClick={() => sliderRef.current?.slickNext()}
            className="h-[48px] w-[48px] sm:h-[56px] sm:w-[56px] md:h-[60px] md:w-[60px] rounded-full bg-white border border-[#E6E8F5] shadow-sm flex items-center justify-center hover:bg-indigo-50 transition"
          >
            <ChevronRight size={24} className="sm:w-[28px] sm:h-[28px] md:w-[30px] md:h-[30px] text-indigo-600" />
          </button>
        </div>
      </div>
    </section>
  );
}

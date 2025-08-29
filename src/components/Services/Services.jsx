import React, { useEffect, useState } from "react";
import styles from "./ServicesSection.module.css";
import { Fade } from "react-awesome-reveal";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBrain,
  faEye,
  faStethoscope,
  faToilet,
  faHeartPulse,
  faCapsules,
  faXRay,
} from "@fortawesome/free-solid-svg-icons";

const ServicesSection = ({ showAll = false }) => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const services = [
    { title: "Urology", icon: faToilet, image: "https://html.awaikenthemes.com/dispnsary/images/service-img-1.jpg" },
    { title: "Neurology", icon: faBrain, image: "https://html.awaikenthemes.com/dispnsary/images/service-img-2.jpg" },
    { title: "Eye Care", icon: faEye, image: "https://html.awaikenthemes.com/dispnsary/images/service-img-3.jpg" },
    { title: "Cardiology", icon: faHeartPulse, image: "https://html.awaikenthemes.com/dispnsary/images/service-img-4.jpg" },
    { title: "Dermatology", icon: faCapsules, image: "https://html.awaikenthemes.com/dispnsary/images/service-img-5.jpg" },
    { title: "Orthopedics", icon: faXRay, image: "https://html.awaikenthemes.com/dispnsary/images/service-img-6.jpg" },
  ];

  const visible = showAll ? services : services.slice(0, 3);

  return (
    <section className="py-12 sm:py-14 md:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[30px] sm:rounded-[40px] md:rounded-[50px] bg-indigo-50 p-6 sm:p-8 md:p-10">
          <div className="text-[rgb(71,83,191)] flex items-center justify-center space-x-3">
            <FontAwesomeIcon icon={faStethoscope} className="text-[18px] sm:text-[20px]" />
            <p className="text-[15px] sm:text-[16px] font-semibold">Our Services</p>
          </div>

          <h2 className="mt-3 text-[28px] sm:text-[34px] md:text-[40px] max-w-[720px] w-full mx-auto font-semibold text-gray-800 leading-tight text-center">
            Comprehensive services for your health
          </h2>

          <Fade cascade direction="up" triggerOnce damping={0.2}>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {visible.map((service, index) => (
                <div
                  key={index}
                  onClick={() => setSelected(service)}
                  className={`${styles.serviceBox}
                    bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[36px]
                    shadow-md p-5 sm:p-6 md:p-7 text-left
                    hover:shadow-lg transition duration-300
                    flex flex-col justify-between
                    min-h-[340px] sm:min-h-[380px] lg:min-h-[400px]
                    cursor-pointer`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setSelected(service)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`relative group ${styles.iconGlow}
                                    text-white w-12 h-12 sm:w-14 sm:h-14
                                    flex items-center justify-center rounded-full text-base sm:text-lg flex-shrink-0`}
                      >
                        <FontAwesomeIcon icon={service.icon} className="z-10" />
                      </div>
                      <h3 className="font-semibold text-[17px] sm:text-[19px]">{service.title}</h3>
                    </div>
                    <FontAwesomeIcon icon={faArrowRight} className="text-black text-base sm:text-lg" />
                  </div>

                  <hr className="border-t border-gray-200 mb-3 sm:mb-4" />
                  <p className="text-[14px] sm:text-[15px] text-gray-600 mb-3 sm:mb-4">
                    Click to learn more about {service.title}.
                  </p>

                  <div className="relative group overflow-hidden rounded-xl sm:rounded-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-36 sm:h-40 md:h-44 lg:h-48 object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="shine-effect" />
                  </div>
                </div>
              ))}
            </div>
          </Fade>

          <div className={`${showAll ? "mt-2" : "mt-6"} text-center`}>
            <p className="text-[15px] sm:text-[16px] text-gray-600 max-w-[720px] w-full mx-auto">
              From preventive care to specialized treatments, our wide range of services is
              designed to support your health at every stage.
            </p>

            {!showAll && (
              <div className="mt-6">
                <Link
                  to="/services"
                  className="inline-block rounded-full bg-[#4753BF] px-6 sm:px-7 py-2.5 sm:py-3 text-white font-semibold shadow hover:opacity-90 transition"
                >
                  View All Services
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-3"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-xl sm:rounded-2xl shadow-lg w-full max-w-sm sm:max-w-md p-5 sm:p-6 md:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
              aria-label="Close"
            >
              ✕
            </button>

            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{selected.title}</h2>
            <p className="text-gray-600 text-[14px] sm:text-[15px] mb-5 sm:mb-6">
              This is a detailed description about <b>{selected.title}</b>. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </p>

            <img
              src={selected.image}
              alt={selected.title}
              className="rounded-lg sm:rounded-xl w-full h-40 sm:h-48 object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ServicesSection;

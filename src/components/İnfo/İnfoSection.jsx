import { faStethoscope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowRightIcon, PlusIcon } from '@heroicons/react/24/solid';
import React from "react";
import Button from "./Button";

const avatarUrls = [
  "https://html.awaikenthemes.com/dispnsary/images/happy-client-img-1.jpg",
  "https://html.awaikenthemes.com/dispnsary/images/happy-client-img-2.jpg",
  "https://html.awaikenthemes.com/dispnsary/images/happy-client-img-3.jpg",
  "https://html.awaikenthemes.com/dispnsary/images/happy-client-img-4.jpg",
];

export default function InfoSection() {
  return (
    <section className="w-full py-12 sm:py-14 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 lg:mb-12 relative">
          <div className="flex space-x-2 justify-center text-[rgb(71,83,191)]">
            <FontAwesomeIcon icon={faStethoscope} className="text-[18px] sm:text-[20px]" />
            <p className="text-[14px] sm:text-[15px] font-semibold">Our Numbers</p>
          </div>

          <h2 className="text-[28px] sm:text-[34px] md:text-[40px] font-bold text-[#0B1030] leading-tight">
            Health is wealth, and the medical <br className="hidden md:block" /> field
          </h2>

          <img
            src="https://normmedikal.net/wp-content/uploads/2021/04/littmann-pediatric-2113r.jpeg"
            alt="3D Littmann stethoscope"
            className="hidden lg:block absolute -left-60 top-1/2 -translate-y-1/2 w-52 xl:w-64 opacity-80 pointer-events-none"
          />

          <p className="mt-3 sm:mt-4 text-[#3C4162] text-[14px] sm:text-[15px]">
            Excellence in healthcare is our standard, and our numbers back it up. From
            patient satisfaction rates to successful treatment outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          <div className="group relative overflow-hidden rounded-[30px] sm:rounded-[40px] bg-[#EEF0FF] p-5 sm:p-6 md:p-8 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 sm:gap-6">
              <div>
                <img
                  src="https://html.awaikenthemes.com/dispnsary/images/icon-health-item-1.svg"
                  className="w-12 sm:w-14 md:w-16 h-auto"
                  alt=""
                />
                <h3 className="mt-3 sm:mt-4 text-lg sm:text-xl font-semibold text-[#0B1030]">
                  Your Health, Our Priority in Wellcare
                </h3>
                <Button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
              </div>
              <div className="relative">
                <img
                  src="https://html.awaikenthemes.com/dispnsary/images/health-item-img-1.png"
                  alt="Doctors illustration"
                  className="mx-auto mt-8 sm:mt-12 md:mt-16 w-40 sm:w-52 md:w-64 lg:w-72 h-auto"
                />
              </div>
            </div>
          </div>

          <div className="overflow-hidden group rounded-[30px] sm:rounded-[40px] shadow-sm relative">
            <img
              src="https://html.awaikenthemes.com/dispnsary/images/health-item-img-2.jpg"
              alt="Nurse caring for patient"
              className="h-full w-full object-cover"
            />
            <span className="absolute -top-full w-full h-full bg-white/20 group-hover:top-0 transition-all duration-900 ease-in-out pointer-events-none" />
          </div>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          <div className="group overflow-hidden rounded-[30px] sm:rounded-[40px] shadow-sm relative">
            <img
              src="https://html.awaikenthemes.com/dispnsary/images/health-item-img-3.jpg"
              alt="Doctor with patient"
              className="h-full w-full object-cover"
            />
            <span className="absolute -top-full w-full h-full bg-white/20 group-hover:top-0 transition-all duration-500 ease-in-out pointer-events-none" />
          </div>

          <div className="rounded-[30px] sm:rounded-[40px] bg-[#F4F6FF] p-6 sm:p-8 shadow-sm flex flex-col items-center justify-center text-center">
            <div className="mx-auto h-7 sm:h-8">
              <img
                src="https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg"
                alt="Google"
                className="h-7 sm:h-8 w-auto mx-auto"
              />
            </div>
            <p className="mt-2 sm:mt-3 text-[#0B1030] text-base sm:text-lg md:text-xl font-semibold">
              58M+ Happy Clients
            </p>
            <div className="mt-4 sm:mt-5 flex items-center -space-x-3 sm:scale-110 md:scale-125">
              {avatarUrls.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`client ${i + 1}`}
                  className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 border-white object-cover"
                />
              ))}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="ml-3 inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center cursor-pointer rounded-full border border-dashed border-[#B5B9D8] text-[#3C4162]"
                aria-label="Add more"
              >
                <PlusIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[30px] sm:rounded-[40px] bg-white shadow-sm">
            <div className="grid grid-cols-2 gap-2 p-5 sm:p-6 md:p-8 bg-[#EEF0FF]">
              <div className="pr-1 sm:pr-2">
                <h4 className="text-[17px] sm:text-[19px] font-semibold text-[#000] leading-snug">
                  Healing Starts Here Caring for You Always
                </h4>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="mt-4 sm:mt-6 inline-flex items-center gap-2 text-indigo-600 font-medium cursor-pointer"
                >
                  Learn More
                  <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              <div className="flex items-end justify-end">
                <img
                  src="https://html.awaikenthemes.com/dispnsary/images/health-item-img-4.png"
                  alt="Nurse portrait"
                  className="mt-6 sm:mt-8 w-32 sm:w-40 md:w-48 lg:w-56 h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

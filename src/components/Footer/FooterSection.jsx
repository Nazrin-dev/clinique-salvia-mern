import React from "react";
import { Mail, Phone, MapPin, Globe, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const linkBase =
    "text-gray-300 hover:text-white transition-colors duration-200";
  const listItem =
    "flex items-center gap-3 py-1.5 hover:translate-x-0.5 transition-transform";

  return (
    <section className="px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12 bg-transparent">
      <div
        className="bg-[#0B1030] text-gray-300 rounded-[28px] sm:rounded-[32px] md:rounded-[40px] 
                      shadow-[0_20px_40px_rgba(11,16,48,0.35)] overflow-hidden
                      mx-auto max-w-[1400px]"
      >
        <div className="px-5 sm:px-8 lg:px-12 py-10 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-indigo-600">
                  <span className="h-5 w-5 sm:h-6 sm:w-6 rounded-sm border-2 border-white" />
                </span>
                <h3 className="text-white text-xl sm:text-2xl font-semibold">Clinique Salvia</h3>
              </div>
              <p className="mt-6 sm:mt-8 lg:mt-10 fonr-semibold text-gray-200 text-sm sm:text-base">
                We offer a wide range of healthcare services to meet your needs.
              </p>
            </div>

            <div>
              <h4 className="text-white text-base sm:text-lg font-semibold">Healthcare</h4>
              <ul className="mt-3 sm:mt-4 space-y-1">
                {[
                  "Doctors",
                  "Diagnostics",
                  "Caregiver",
                  "Hospitality",
                  "Emergency",
                ].map((x) => (
                  <li key={x} className={listItem}>
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    <a href="#" className={linkBase}>
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-base sm:text-lg font-semibold">Quick Links</h4>
              <ul className="mt-3 sm:mt-4 space-y-1">
                {["Home", "About Us", "Faqs", "Blogs", "Facilities"].map((x) => (
                  <li key={x} className={listItem}>
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    <a href="#" className={linkBase}>
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-base sm:text-lg font-semibold">Contact Us</h4>
              <ul className="mt-3 sm:mt-4 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-indigo-700/40">
                    <Mail className="h-4 w-4 text-white" />
                  </span>
                  <a href="mailto:info@domain.com" className={`${linkBase} text-sm sm:text-base`}>
                    info@domain.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-indigo-700/40">
                    <Phone className="h-4 w-4 text-white" />
                  </span>
                  <a href="tel:+1213465789" className={`${linkBase} text-sm sm:text-base`}>
                    +1 (213) 465 789
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-indigo-700/40">
                    <MapPin className="h-4 w-4 text-white" />
                  </span>
                  <span className="text-sm sm:text-base">2464 Royal Ln. Mesa, New Jersey</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 flex items-center">
            <span className="flex-1 h-px bg-white/30" />
            <div className="mx-4 sm:mx-6 flex items-center gap-3 sm:gap-4">
              {[
                { Icon: Globe, label: "Website" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full
                             bg-[#0B1030] ring-1 ring-white/15 hover:bg-white/5 transition"
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-300" />
                </a>
              ))}
            </div>
            <span className="flex-1 h-px bg-white/30" />
          </div>

          <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            <div className="text-xs sm:text-sm text-gray-300">
              Copyright © {new Date().getFullYear()} All Rights Reserved.
            </div>
            <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm">
              <a href="#" className="text-gray-300 hover:text-white">
                Privacy Policy
              </a>
              <span className="h-1 w-1 rounded-full bg-indigo-500 inline-block" />
              <a href="#" className="text-gray-300 hover:text-white">
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faChevronDown, faStethoscope } from "@fortawesome/free-solid-svg-icons";
import { EmergencyCard } from "./Emergencycard";

const faqs = [
  { q: "What should I bring to my first appointment?", a: "For your first visit, please bring a valid ID, your insurance card, any current medications or a list of them, and any relevant medical records." },
  { q: "How do I schedule an appointment?", a: "You can book online or call our front desk. We also accept walk-ins based on availability." },
  { q: "What insurance plan do you accept?", a: "For your first visit, please bring a valid ID, your insurance card, any current medications or a list of them, and any relevant medical records" },
  { q: "Can I get a prescription refill without an appointment?", a: "For your first visit, please bring a valid ID, your insurance card, any current medications or a list of them, and any relevant medical records" },
  { q: "What should I expect during my first visit?", a: "A brief intake, vitals, medical history, then a consultation with a provider." },
  { q: "How are treatment plans customized for individual needs?", a: "We combine your history, tests and goals to build a personalized plan." },
];

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[30px] sm:rounded-[40px] lg:rounded-[50px] bg-[#EEF0FF] p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            <div className="relative">
              <div className="flex items-center gap-2 text-[#4753BF] mb-3">
                <FontAwesomeIcon icon={faStethoscope} className="text-[16px] sm:text-[18px]" />
                <span className="text-sm sm:text-[15px] font-medium">Frequently Asked Questions</span>
              </div>

              <h2 className="text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.15] font-bold text-[#0B1030]">
                Helping you understand <br className="hidden md:block" /> healthcare
              </h2>

              <p className="mt-4 text-gray-500 text-[14px] sm:text-[15px] lg:text-[16px] max-w-[560px]">
                Here to make your experience as seamless as possible—explore answers to
                common questions about our services, policies, and patient care.
              </p>

              <EmergencyCard
                className="mt-8 sm:mt-10 bg-white rounded-[28px] sm:rounded-[40px] shadow-sm
                           w-full md:max-w-[520px] px-6 py-6 flex flex-wrap md:flex-nowrap items-center gap-4 cursor-pointer"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#CFD3FF] flex items-center justify-center">
                  <FontAwesomeIcon icon={faPhone} className="text-[#4753BF] text-lg sm:text-xl" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm sm:text-[15px] text-gray-500 font-semibold">We always take care of your smile</p>
                  <p className="text-[18px] sm:text-[20px] md:text-[22px] font-bold">24/7 Emergency</p>
                  <p className="text-gray-600 text-sm sm:text-[15px] font-semibold">659-888-589</p>
                </div>
              </EmergencyCard>
            </div>

            <div>
              {faqs.map((item, i) => {
                const isOpen = open === i;
                const panelId = `faq-panel-${i}`;
                return (
                  <div key={i} className="border-b border-black/10">
                    <div
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setOpen(isOpen ? -1 : i);
                        }
                      }}
                      className="group w-full px-3 sm:px-4 py-4 sm:py-5 flex items-center justify-between
                                 cursor-pointer select-none hover:bg-white/60 rounded-xl"
                    >
                      <span className="font-semibold text-[17px] sm:text-[19px] text-[#0B1030]">{item.q}</span>
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        className={`ml-4 sm:ml-6 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </div>

                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className={`px-3 sm:px-4 transition-all duration-300 overflow-hidden
                                  ${isOpen ? "max-h-40 sm:max-h-48 md:max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      <p className="pb-5 text-gray-600 text-[14px] sm:text-[15px]">{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

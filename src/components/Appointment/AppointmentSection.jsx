import React from "react";
import Button from "./Button";

export default function AppointmentCTA() {
  return (
    <section className="w-full py-10 sm:py-12 md:py-16">
      <div
        className="
          bg-[#0B1030] rounded-[28px] sm:rounded-[36px] md:rounded-[40px]
          overflow-hidden relative max-w-[1320px] mx-auto
          flex flex-col lg:flex-row items-center justify-between
          px-5 sm:px-8 lg:px-12 py-6 sm:py-8
          gap-6 lg:gap-0
        "
      >
        <img
          src="https://html.awaikenthemes.com/dispnsary/images/cta-img-1.png"
          alt="Medical tools"
          className="hidden lg:block scale-120 object-contain self-end lg:w-[32%] xl:w-[30%]"
        />

        <div className="text-center max-w-md sm:max-w-lg md:max-w-xl mx-auto">
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
            Take the first step to <br className="hidden sm:block" /> better health
          </h2>

          <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3 sm:gap-4">
            <Button />
          </div>

          <p className="text-white/80 mt-3 sm:mt-4 text-xs sm:text-sm">
            It only <span className="font-bold">takes 2 minutes</span> to complete
          </p>
        </div>

        <img
          src="https://html.awaikenthemes.com/dispnsary/images/cta-img-2.png"
          alt="Doctor"
          className="hidden lg:block object-contain scale-120 mt-10 lg:mt-15 lg:w-[32%] xl:w-[30%]"
        />
      </div>
    </section>
  );
}

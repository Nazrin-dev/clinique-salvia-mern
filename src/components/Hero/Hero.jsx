import React from "react";
import Button from "./Button";
import ButtonSecond from "./ButtonAbout";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStethoscope } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="
        relative overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[50px] mx-3
        h-200 min-h-[420px] sm:min-h-[520px] md:min-h-[620px]   /* yalnız responsive min-h əlavə etdim */
      "
    >
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 w-full h-full object-cover z-0"
        playsInline
      >
        <source
          src="https://demo.awaikenthemes.com/assets/videos/dispnsary-video.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-[rgba(11,16,48,1)] opacity-50 z-10"></div>

      <div
        style={{ fontFamily: '"DM Sans", sans-serif' }}
        className="
          relative z-20 py-8 sm:py-10 md:py-12
          px-4 sm:px-6 lg:px-8
          w-full h-full
          flex flex-col items-center justify-center
          space-y-6 sm:space-y-8
          text-center
        "
      >
        <div
          className="
            relative z-20 flex flex-col items-center justify-center
            space-y-5 sm:space-y-7
            w-full max-w-[1100px]  /* w-180 toxunmadım, sadəcə max-width verdim */
            text-center
          "
        >
          <div className="flex items-center justify-center gap-2">
            <FontAwesomeIcon
              icon={faStethoscope}
              className="text-white text-[20px] sm:text-[22px] md:text-[25px]"
            />
            <p className="font-semibold text-white text-sm sm:text-base">
              Your Health Our Priority
            </p>
          </div>

          <h1 className="font-bold text-white leading-tight text-[clamp(28px,6vw,56px)]">
            Welcome to , Clinique Salvia
          </h1>

          <p className="text-white text-sm sm:text-base md:text-lg max-w-[900px]">
            Experience healthcare you can trust. Our dedicated team provides
            compassionate, high-quality care.
          </p>
        </div>

        <div
          style={{ fontFamily: '"DM Sans", sans-serif' }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <Link to="/appointment"><Button /></Link>
          <Link to="/about"><ButtonSecond /></Link>
        </div>

        <div className="w-full max-w-[680px] h-[1px] bg-white/30 mx-auto"></div>
      </div>
    </section>
  );
}

export default Hero;

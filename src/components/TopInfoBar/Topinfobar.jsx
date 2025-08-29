import React from "react";
import {
  FiClock,
  FiMail,
  FiInstagram,
  FiDribbble,
  FiGlobe,
  FiPhone,
} from "react-icons/fi";

export default function TopInfoBar() {
  return (
    <div className="bg-[#3F51B5] text-white text-[13px]">
      <div className="mx-auto max-w-[1200px] px-4 py-2
                      flex flex-wrap md:flex-nowrap items-center
                      justify-center md:justify-between
                      gap-x-4 gap-y-1">
        <div className="flex items-center gap-2">
          <FiClock className="shrink-0" strokeWidth={3} />
          <span className="whitespace-nowrap">
            <b>Working Hour:</b> 08:00am – 09:00pm
          </span>
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <FiMail className="shrink-0" strokeWidth={3} />
          <a
            href="mailto:info@domainname.com"
            className="hover:underline truncate max-w-[160px] sm:max-w-none"
            title="info@domainname.com"
          >
            <b className="hidden sm:inline">Email:</b>{" "}
            info@domainname.com
          </a>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3">
            <a href="#" aria-label="Instagram" className="hover:opacity-80">
              <FiInstagram strokeWidth={3} />
            </a>
            <a href="#" aria-label="Dribbble" className="hover:opacity-80">
              <FiDribbble strokeWidth={3} />
            </a>
            <a href="#" aria-label="Website" className="hover:opacity-80">
              <FiGlobe strokeWidth={3} />
            </a>
          </div>

          <span className="flex items-center gap-1 border-l border-white/40 pl-3">
            <span className="hidden sm:inline"><b>Contact:</b></span>
            <a
              href="tel:+123456789"
              className="font-semibold hover:underline flex items-center gap-1 whitespace-nowrap"
            >
              <FiPhone strokeWidth={3} /> +123 (456) 789
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}

import React from "react";

const HoverImage = ({ src, alt, wrapperClass = "", imgClass = "" }) => {
  return (
    <div
      className={`group relative overflow-hidden ${wrapperClass}`}
    >
      <img
        src={src}
        alt={alt}
        className={`w-full h-auto object-cover ${imgClass}`}
      />
      <span
        className="absolute -top-full w-full h-full bg-white/20
                   group-hover:top-full transition-all duration-700 ease-in-out pointer-events-none"
      />
    </div>
  );
};

export default HoverImage;

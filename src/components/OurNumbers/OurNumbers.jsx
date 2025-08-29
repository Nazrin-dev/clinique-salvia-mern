import { faStethoscope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect, useState } from 'react';

const stats = [
  { value: 85, filled: false },
  { value: 72, filled: true },
  { value: 95, filled: false },
  { value: 76, filled: true },
];

const StatItem = ({ value, filled, index, isHovered }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      if (current < value) {
        current++;
        setCount(current);
      } else {
        clearInterval(interval);
      }
    }, 70);
    return () => clearInterval(interval);
  }, [value]);

  const basePosition = (index === 0 || index === 2) ? 'mb-6 sm:mb-8' : 'mt-6 sm:mt-8';

  const hoverTranslate =
    isHovered
      ? (index === 0 || index === 2)
        ? 'translate-y-4 sm:translate-y-6'
        : '-translate-y-4 sm:-translate-y-6'
      : '';

  return (
   <div
  className={`cursor-pointer
    w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80
    rounded-full
    flex flex-col items-center justify-center text-center
    transition-transform duration-300 ease-in-out
    ${basePosition} ${hoverTranslate}
    ${filled
      ? 'bg-[#4753BF] text-white'
      : 'border-2 border-indigo-600 bg-white text-black'}
  `}
>
      <p className="text-2xl sm:text-3xl md:text-4xl font-bold">{count}%</p>
      <p className="text-[12px] sm:text-sm md:text-base mt-2 px-3 sm:px-4 leading-snug text-center">
        Of our members start with moderate to severe symptom
      </p>
    </div>
  );
};


export default function OurNumbers() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="text-center py-12 sm:py-16 md:py-20 px-4 space-y-3">
      <div className="text-[rgb(71,83,191)] flex items-center justify-center space-x-3 ">
        <FontAwesomeIcon icon={faStethoscope} className="text-[18px] sm:text-[20px]" />
        <p className="text-[15px] sm:text-[16px] font-semibold">Our Numbers</p>
      </div>

      <h3 className="text-[28px] sm:text-[36px] md:text-[45px] w-[700px] max-w-[92%] mx-auto font-bold">
        By the numbers: excellence in health
      </h3>

      <p className="text-gray-600 text-[14px] sm:text-[15px] md:text-[16px] max-w-2xl w-[92%] mx-auto mb-8 sm:mb-12">
        Excellence in healthcare is our standard, and our numbers back it up. From patient satisfaction rates to successful treatment outcomes.
      </p>

      <div
        className="flex justify-center items-end flex-wrap gap-0"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="mx-[-10px] sm:mx-[-12px] md:mx-[-14px] lg:mx-[-16px]"
          >
            <StatItem value={stat.value} filled={stat.filled} index={idx} isHovered={hovered} />
          </div>
        ))}
      </div>
    </section>
  );
}

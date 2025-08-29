import React, { useEffect, useRef } from "react";

export default function CursorDot({
  size = 10,      
  color = "#4753BF", 
  opacity = 1,
  lerp = 0.25,      
}) {
  const dotRef = useRef(null);
  const pos = useRef({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  });
  const target = useRef({ ...pos.current });
  const raf = useRef();

  const isCoarse =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(pointer: coarse)").matches;
  if (isCoarse) return null;

  useEffect(() => {
    const onMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * lerp;
      pos.current.y += (target.current.y - pos.current.y) * lerp;
      const el = dotRef.current;
      if (el) {
        el.style.transform = `translate3d(${pos.current.x - size / 2}px, ${
          pos.current.y - size / 2
        }px, 0)`;
      }
      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, [size, lerp]);

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
      style={{
        width: size,
        height: size,
        background: color,
        opacity,
      }}
    />
  );
}

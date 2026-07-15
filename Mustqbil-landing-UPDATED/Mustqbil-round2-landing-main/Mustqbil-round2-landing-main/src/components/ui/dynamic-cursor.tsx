import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export function DynamicCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${clientX}px`;
        cursorRef.current.style.top = `${clientY}px`;
      }

      if (glowRef.current) {
        glowRef.current.style.left = `${clientX}px`;
        glowRef.current.style.top = `${clientY}px`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed w-4 h-4 -translate-x-1/2 -translate-y-1/2 z-50"
      >
        <div className="w-4 h-4 border-2 border-blue-400 rounded-full opacity-70" />
      </div>

      {/* Glow effect */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed w-8 h-8 -translate-x-1/2 -translate-y-1/2 z-40"
      >
        <div className="w-8 h-8 bg-blue-500/20 rounded-full blur-xl" />
      </div>
    </>
  );
}

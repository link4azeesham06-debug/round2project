import { useEffect, useRef, useState } from "react";

interface ParallaxProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxSection({ children, offset = 0.5, className = "" }: ParallaxProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [offset_, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (elementRef.current) {
        const elementTop = elementRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight) {
          const scrollAmount = (windowHeight - elementTop) * offset;
          setOffset(scrollAmount);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [offset]);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        transform: `translateY(${offset_}px)`,
        transition: "transform 0.1s ease-out",
      }}
    >
      {children}
    </div>
  );
}

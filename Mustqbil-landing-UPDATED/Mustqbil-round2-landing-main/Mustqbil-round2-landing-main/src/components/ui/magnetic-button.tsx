import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode, useRef, useState } from "react";

type MagneticButtonProps = Omit<HTMLMotionProps<"button">, "ref" | "children"> & {
  children: ReactNode;
  /** Purely cosmetic — accepted for API compatibility with shadcn Button. */
  size?: "sm" | "md" | "lg" | "icon" | "default";
  /** Purely cosmetic — accepted for API compatibility with shadcn Button. */
  variant?: "default" | "outline" | "ghost" | "secondary" | "destructive" | "link";
};

export function MagneticButton({
  children,
  size: _size,
  variant: _variant,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = e.clientX - centerX;
    const y = e.clientY - centerY;
    const distance = Math.sqrt(x * x + y * y);
    if (distance < 100) {
      const pull = 20;
      setPosition({ x: (x / distance) * pull, y: (y / distance) * pull });
    }
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      animate={position}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}


import { motion } from "framer-motion";
import { ReactNode } from "react";

export function GlassmorphicCard({
  children,
  className = "",
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <motion.div
      className={`relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 overflow-hidden ${className}`}
      whileHover={hover ? { y: -8, borderColor: "rgba(59, 130, 246, 0.5)" } : {}}
      transition={{ duration: 0.3 }}
    >
      {/* Animated gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-primary/0 hover:bg-primary/5 transition-all duration-300 pointer-events-none" />
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

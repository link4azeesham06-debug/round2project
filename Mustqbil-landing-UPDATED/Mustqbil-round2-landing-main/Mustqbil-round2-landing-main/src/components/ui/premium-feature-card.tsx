import { motion } from "framer-motion";
import { ReactNode } from "react";
import { GlassmorphicCard } from "./glassmorphic-card";

export function PremiumFeatureCard({
  icon,
  title,
  description,
  delay = 0,
  accentColor = "#3b82f6",
}: {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
  accentColor?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <GlassmorphicCard>
        <div className="flex flex-col h-full">
          {/* Icon container with animated glow */}
          <motion.div
            className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring" }}
            style={{ backgroundColor: `${accentColor}20` }}
          >
            <div
              className="absolute inset-0 rounded-xl blur opacity-75"
              style={{ backgroundColor: accentColor }}
            />
            <div className="relative text-lg" style={{ color: accentColor }}>
              {icon}
            </div>
          </motion.div>

          <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground flex-1">{description}</p>

          {/* Animated bottom accent */}
          <motion.div
            className="mt-4 h-1 rounded-full opacity-0 group-hover:opacity-100"
            style={{ backgroundColor: accentColor }}
            whileHover={{ scaleX: 1 }}
            initial={{ scaleX: 0 }}
          />
        </div>
      </GlassmorphicCard>
    </motion.div>
  );
}

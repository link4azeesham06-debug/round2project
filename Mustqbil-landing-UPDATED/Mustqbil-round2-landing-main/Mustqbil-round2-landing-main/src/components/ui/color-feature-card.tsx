import { motion } from "framer-motion";
import { ReactNode } from "react";

export interface ColorFeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  image: string;
  /** e.g. "from-fuchsia-500 to-purple-600" */
  gradient: string;
  /** ring/glow tint, plain hex or rgba */
  glow: string;
  delay?: number;
}

/**
 * Dribbble-style multi-color feature card:
 * - unique gradient + glow per card
 * - preview image sitting inside a tinted "screen"
 * - interactive tilt / lift on hover
 */
export function ColorFeatureCard({
  icon,
  title,
  description,
  image,
  gradient,
  glow,
  delay = 0,
}: ColorFeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      style={{ transformStyle: "preserve-3d" }}
      className="group relative"
    >
      {/* Outer glow */}
      <div
        aria-hidden
        className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
        style={{ background: glow }}
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl">
        {/* Image preview area with gradient wash */}
        <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${gradient}`}>
          <img
            src={image}
            alt={title}
            loading="lazy"
            width={800}
            height={600}
            className="absolute inset-0 h-full w-full object-cover mix-blend-luminosity opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:mix-blend-normal group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />

          {/* Floating icon chip */}
          <div className="absolute left-4 top-4">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
            >
              {icon}
            </div>
          </div>

          {/* Corner tag */}
          <div className="absolute right-4 top-4">
            <div className="rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-white/80 backdrop-blur">
              Live
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground flex-1">{description}</p>

          {/* Animated underline accent */}
          <div className="mt-4 h-[3px] w-10 rounded-full transition-all duration-500 group-hover:w-full"
               style={{ background: glow }} />
        </div>
      </div>
    </motion.div>
  );
}

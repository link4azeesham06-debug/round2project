import { ReactNode } from "react";

export function Marquee({
  children,
  reverse = false,
  pauseOnHover = false,
}: {
  children: ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
}) {
  return (
    <div className="relative overflow-hidden bg-background/50">
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .marquee-content {
          animation: ${reverse ? "scroll-right" : "scroll-left"} 30s linear infinite;
          ${pauseOnHover ? "animation-play-state: running;" : ""}
        }
        .marquee-container:hover .marquee-content {
          ${pauseOnHover ? "animation-play-state: paused;" : ""}
        }
      `}</style>
      <div className="marquee-container flex" onMouseEnter={(e) => {
        if (pauseOnHover) {
          e.currentTarget.style.animationPlayState = "paused";
        }
      }} onMouseLeave={(e) => {
        if (pauseOnHover) {
          e.currentTarget.style.animationPlayState = "running";
        }
      }}>
        <div className="marquee-content flex shrink-0 gap-12">
          {children}
          {children}
        </div>
      </div>
    </div>
  );
}

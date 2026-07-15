import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Layout } from "lucide-react";
import { Button } from "./button";
import { MagneticButton } from "./magnetic-button";

const NAV_ITEMS = [
  { name: "Features", href: "#features" },
  { name: "How it works", href: "#how-it-works" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

/**
 * Floating pill navbar with an animated background indicator that slides
 * to the hovered / active nav item. Inspired by navbar.gallery + landing.love.
 */
export function FloatingNavbar() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (hovered === null || !itemRefs.current[hovered] || !listRef.current) {
      setPillStyle((s) => ({ ...s, opacity: 0 }));
      return;
    }
    const el = itemRefs.current[hovered]!;
    const parent = listRef.current.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    setPillStyle({
      left: rect.left - parent.left,
      width: rect.width,
      opacity: 1,
    });
  }, [hovered]);

  return (
    <div className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 pointer-events-none">
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border border-white/10 px-3 py-2 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "bg-background/70 shadow-[0_10px_40px_-10px_rgba(59,91,253,0.45)]"
            : "bg-background/40 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.6)]"
        }`}
      >
        {/* Logomark */}
        <a href="#top" className="flex shrink-0 items-center gap-2 pl-2 pr-1">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c5cff] via-[#3b5bfd] to-[#22d3ee] text-white shadow-lg shadow-primary/30">
            <Layout className="h-4 w-4" />
            <span className="absolute inset-0 rounded-2xl bg-white/10 mix-blend-overlay" />
          </span>
          <span className="hidden sm:inline text-sm font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            Clarity
          </span>
        </a>

        {/* Center nav pill with sliding indicator */}
        <div
          ref={listRef}
          className="relative hidden md:flex items-center rounded-full bg-white/5 p-1 border border-white/5"
          onMouseLeave={() => setHovered(null)}
        >
          <motion.span
            className="absolute top-1 bottom-1 rounded-full bg-gradient-to-r from-[#7c5cff]/25 via-[#3b5bfd]/25 to-[#22d3ee]/25 border border-white/10"
            animate={{ left: pillStyle.left, width: pillStyle.width, opacity: pillStyle.opacity }}
            transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.6 }}
          />
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              onMouseEnter={() => setHovered(i)}
              className="relative z-10 px-4 py-1.5 text-sm font-medium text-muted-foreground hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" size="sm" className="rounded-full text-muted-foreground hover:text-white hover:bg-white/10">
            Log in
          </Button>
          <MagneticButton
            size="sm"
            className="rounded-full bg-gradient-to-r from-[#7c5cff] to-[#22d3ee] text-white shadow-lg shadow-primary/30 hover:opacity-90"
          >
            Start free trial
          </MagneticButton>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </motion.header>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto absolute top-20 left-4 right-4 md:hidden rounded-2xl border border-white/10 bg-background/95 backdrop-blur-xl p-4 shadow-2xl"
        >
          <nav className="flex flex-col gap-1 text-sm font-medium text-muted-foreground">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-white/5 hover:text-white transition-colors"
              >
                {item.name}
              </a>
            ))}
            <hr className="border-white/10 my-2" />
            <Button variant="ghost" size="sm" className="justify-start">Log in</Button>
            <Button className="bg-gradient-to-r from-[#7c5cff] to-[#22d3ee] text-white">Start free trial</Button>
          </nav>
        </motion.div>
      )}
    </div>
  );
}

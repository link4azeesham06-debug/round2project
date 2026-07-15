import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Check,
  Layout,
  Zap,
  Shield,
  BarChart3,
  Users,
  Sparkles,
  Rocket,
  Workflow,
  TrendingUp,
} from "lucide-react";
// (no local state needed here anymore)
import { motion } from "framer-motion";
import { ParallaxSection } from "@/components/3d/ParallaxSection";
import { EnhancedFooter } from "@/components/3d/EnhancedFooter";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { DynamicCursor } from "@/components/ui/dynamic-cursor";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SectionDivider } from "@/components/ui/section-divider";
import { FloatingNavbar } from "@/components/ui/floating-navbar";
import { ColorFeatureCard } from "@/components/ui/color-feature-card";
import featBoards from "@/assets/feat-boards.jpg";
import featSpeed from "@/assets/feat-speed.jpg";
import featTeam from "@/assets/feat-team.jpg";
import featProgress from "@/assets/feat-progress.jpg";
import featSecure from "@/assets/feat-secure.jpg";
import featSetup from "@/assets/feat-setup.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Clarity — Simple project management for focused teams" },
      {
        name: "description",
        content:
          "Clarity helps small teams plan work, track progress, and ship faster without the clutter of complex project management tools.",
      },
      {
        property: "og:title",
        content: "Clarity — Simple project management for focused teams",
      },
      {
        property: "og:description",
        content:
          "Clarity helps small teams plan work, track progress, and ship faster without the clutter of complex project management tools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background relative overflow-hidden">
      {/* Premium UI enhancements */}
      <ScrollProgress />
      <DynamicCursor />

      {/* Floating pill navbar (landing.love / navbar.gallery inspired) */}
      <FloatingNavbar />

      <main className="flex-1 relative">
        {/* HERO SECTION */}
        <section className="relative flex flex-col items-center justify-center px-4 pt-28 pb-20 sm:px-6 lg:px-8 overflow-hidden">
          <motion.div
            className="relative z-10 mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Badge */}
            <motion.div
              className="mb-6 inline-block"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-medium text-blue-300">Introducing Clarity Pro</span>
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl font-bold tracking-tighter text-foreground sm:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-white via-blue-200 to-blue-400 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Project management without the noise
            </motion.h1>

            <motion.p
              className="mt-8 text-xl leading-relaxed text-muted-foreground/80 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Clarity gives small teams a clean, focused workspace to plan tasks, track progress, and ship work together. No bloat. No steep learning curve. Just clarity.
            </motion.p>

            <motion.div
              className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="flex w-full max-w-md items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur hover:border-white/20 transition-colors">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  className="h-11 border-0 bg-transparent text-white placeholder-white/40 focus:outline-none focus:ring-0"
                  aria-label="Work email"
                />
                <MagneticButton
                  size="sm"
                  className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground px-6"
                >
                  Get started
                </MagneticButton>
              </div>
            </motion.div>

            <motion.p
              className="mt-6 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              ✓ 14-day free trial • No credit card required • Cancel anytime
            </motion.p>
          </motion.div>

          {/* Product mockup — a real (mocked) view of Clarity's board.
              Pure CSS/HTML: no WebGL, nothing that can silently fail to
              render. Tilted slightly for depth, with a couple of floating
              status chips echoing the live-collaboration feel of the
              product without stacking on unrelated effects. */}
          <motion.div
            className="relative z-10 mt-16 w-full max-w-4xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            <div
              className="mx-auto rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10 overflow-hidden"
              style={{ transform: "perspective(1400px) rotateX(4deg)" }}
            >
              {/* Browser-style top bar */}
              <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent-foreground/30" />
                <div className="ml-3 flex-1 rounded-md bg-background px-3 py-1 text-xs text-muted-foreground">
                  app.clarity.so/board/product-launch
                </div>
              </div>

              <div className="flex text-left">
                {/* Sidebar */}
                <div className="hidden w-40 shrink-0 border-r border-border bg-muted/30 p-4 sm:block">
                  <div className="mb-5 flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <Layout className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-foreground">Clarity</span>
                  </div>
                  <nav className="space-y-1 text-xs text-muted-foreground">
                    <div className="rounded-md bg-primary/10 px-2 py-1.5 font-medium text-primary">Board</div>
                    <div className="px-2 py-1.5">Projects</div>
                    <div className="px-2 py-1.5">Team</div>
                    <div className="px-2 py-1.5">Settings</div>
                  </nav>
                </div>

                {/* Board */}
                <div className="flex-1 p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-foreground">Product Launch</p>
                      <p className="text-xs text-muted-foreground">7 tasks · 3 teammates</p>
                    </div>
                    <div className="flex -space-x-2">
                      <span className="h-6 w-6 rounded-full border-2 border-card bg-primary/70" />
                      <span className="h-6 w-6 rounded-full border-2 border-card bg-primary/50" />
                      <span className="h-6 w-6 rounded-full border-2 border-card bg-primary/30" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                        To do · 3
                      </p>
                      <div className="space-y-2">
                        <div className="rounded-lg border border-border bg-background p-2.5 text-xs text-foreground shadow-sm">
                          Design landing hero
                        </div>
                        <div className="rounded-lg border border-border bg-background p-2.5 text-xs text-foreground shadow-sm">
                          Write launch copy
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                        In progress · 2
                      </p>
                      <div className="space-y-2">
                        <div className="rounded-lg border border-primary/30 bg-primary/5 p-2.5 text-xs text-foreground shadow-sm">
                          Set up analytics
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                        Done · 4
                      </p>
                      <div className="space-y-2">
                        <div className="rounded-lg border border-border bg-background p-2.5 text-xs text-muted-foreground line-through decoration-muted-foreground/40 shadow-sm">
                          Kickoff meeting
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating status chips */}
            <motion.div
              className="absolute -left-4 top-10 hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-lg sm:-left-8 sm:flex"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Check className="h-3 w-3" />
              </span>
              Task completed
            </motion.div>

            <motion.div
              className="absolute -right-4 bottom-10 hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-lg sm:-right-8 sm:flex"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
            >
              <Users className="h-3.5 w-3.5 text-primary" />
              12 teammates online
            </motion.div>
          </motion.div>
        </section>

        <SectionDivider />

        {/* Features Section — Dribbble-style multi-color grid */}
        <ParallaxSection>
          <section
            id="features"
            className="relative border-t border-border/10 py-24 overflow-hidden"
          >
            {/* Ambient color wash background */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(60% 40% at 20% 20%, rgba(124,92,255,0.18), transparent 60%), radial-gradient(50% 40% at 80% 30%, rgba(34,211,238,0.14), transparent 60%), radial-gradient(50% 40% at 50% 90%, rgba(244,114,182,0.12), transparent 60%)",
              }}
            />

            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <motion.div
                className="mx-auto max-w-2xl text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
                  <span className="text-xs font-medium tracking-wide text-white/80">
                    Features
                  </span>
                </div>
                <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
                    Everything you need,
                  </span>{" "}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#7c5cff] via-[#22d3ee] to-[#f472b6]">
                    nothing more.
                  </span>
                </h2>
                <p className="mt-4 text-lg text-muted-foreground/80">
                  Six focused capabilities — each with its own personality.
                </p>
              </motion.div>

              <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <ColorFeatureCard
                  icon={<Layout className="h-5 w-5" />}
                  title="Simple task boards"
                  description="Drag-and-drop boards that stay out of your way and keep every project scannable at a glance."
                  image={featBoards}
                  gradient="from-violet-500 to-fuchsia-500"
                  glow="linear-gradient(135deg,#a78bfa,#e879f9)"
                  delay={0}
                />
                <ColorFeatureCard
                  icon={<Zap className="h-5 w-5" />}
                  title="Fast prioritization"
                  description="Zero to focused in seconds — clear priorities, due dates and quick-capture keep momentum on your side."
                  image={featSpeed}
                  gradient="from-sky-500 to-cyan-400"
                  glow="linear-gradient(135deg,#38bdf8,#22d3ee)"
                  delay={0.08}
                />
                <ColorFeatureCard
                  icon={<Users className="h-5 w-5" />}
                  title="Team collaboration"
                  description="Comment, assign and mention teammates so everyone stays aligned without a single status meeting."
                  image={featTeam}
                  gradient="from-orange-500 to-rose-500"
                  glow="linear-gradient(135deg,#fb923c,#f43f5e)"
                  delay={0.16}
                />
                <ColorFeatureCard
                  icon={<BarChart3 className="h-5 w-5" />}
                  title="Clear progress"
                  description="Lightweight progress tracking that surfaces project health without spreadsheets or dashboards to maintain."
                  image={featProgress}
                  gradient="from-emerald-500 to-lime-400"
                  glow="linear-gradient(135deg,#34d399,#a3e635)"
                  delay={0.24}
                />
                <ColorFeatureCard
                  icon={<Shield className="h-5 w-5" />}
                  title="Private by default"
                  description="Data encrypted at rest and in transit. Every workspace is invitation-only — nothing leaks unless you say so."
                  image={featSecure}
                  gradient="from-indigo-500 to-violet-600"
                  glow="linear-gradient(135deg,#6366f1,#7c3aed)"
                  delay={0.32}
                />
                <ColorFeatureCard
                  icon={<Check className="h-5 w-5" />}
                  title="Zero setup"
                  description="Create a project in seconds, invite your team with a single link, and start shipping the same afternoon."
                  image={featSetup}
                  gradient="from-pink-500 to-rose-500"
                  glow="linear-gradient(135deg,#ec4899,#f43f5e)"
                  delay={0.4}
                />
              </div>
            </div>
          </section>
        </ParallaxSection>


        {/* How it works Section */}
        <ParallaxSection offset={0.3}>
          <section id="how-it-works" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <motion.div
              className="mb-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
                <span className="text-xs font-medium text-primary">🚀 Getting Started</span>
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Get your team up and running in minutes
              </h2>
              <p className="mt-4 text-lg text-muted-foreground/80">
                Three simple steps to transform how your team works.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0 }}
              >
                <StepCard
                  step="01"
                  title="Create a workspace"
                  description="Sign up and create a workspace for your team in under a minute."
                  icon={<Rocket className="h-6 w-6" />}
                  delay={0}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <StepCard
                  step="02"
                  title="Add your projects"
                  description="Break work into projects and tasks that everyone can see and own."
                  icon={<Workflow className="h-6 w-6" />}
                  delay={0.1}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <StepCard
                  step="03"
                  title="Ship together"
                  description="Track progress, remove blockers, and celebrate wins as a team."
                  icon={<TrendingUp className="h-6 w-6" />}
                  delay={0.2}
                />
              </motion.div>
            </div>
          </section>
        </ParallaxSection>

        <SectionDivider />

        {/* Testimonial Section */}
        <section className="border-y border-border/10 bg-muted/30 py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/2 to-transparent pointer-events-none" />
          
          <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 lg:px-8 relative z-10">
            <motion.blockquote
              className="text-2xl font-medium leading-relaxed text-foreground sm:text-3xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              "We tried three other tools before Clarity. It is the first one our team actually
              wanted to keep using."
            </motion.blockquote>
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="font-semibold text-foreground">Sarah Chen</p>
              <p className="text-sm text-muted-foreground">Product Lead, Northwind Studios</p>
            </motion.div>
          </div>
        </section>

        {/* METRICS SECTION */}
        <section className="relative mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 text-4xl font-bold text-blue-400">
                <AnimatedCounter to={2500} suffix="+" />
              </div>
              <p className="text-muted-foreground">Teams using Clarity</p>
            </motion.div>
            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 text-4xl font-bold text-primary">
                <AnimatedCounter to={50000} suffix="+" />
              </div>
              <p className="text-muted-foreground">Projects managed</p>
            </motion.div>
            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 text-4xl font-bold text-primary">
                <AnimatedCounter to={99.9} suffix="%" />
              </div>
              <p className="text-muted-foreground">Uptime guaranteed</p>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* Pricing Section */}
        <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
              <span className="text-xs font-medium text-primary">💰 Simple Pricing</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Straightforward pricing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Start free, then scale as your team grows.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            <PricingCard
              name="Starter"
              price="$0"
              description="For individuals and small side projects."
              features={["Up to 3 projects", "2 team members", "Basic task boards"]}
              cta="Get started free"
              variant="outline"
              delay={0}
            />
            <PricingCard
              name="Team"
              price="$12"
              period="/user/month"
              description="For growing teams that need to move faster."
              features={[
                "Unlimited projects",
                "Unlimited team members",
                "Advanced progress tracking",
                "Priority support",
              ]}
              cta="Start free trial"
              variant="highlight"
              delay={0.1}
            />
            <PricingCard
              name="Business"
              price="$29"
              period="/user/month"
              description="For organizations with advanced needs."
              features={[
                "Everything in Team",
                "SSO and audit logs",
                "Custom workflows",
                "Dedicated account manager",
              ]}
              cta="Contact sales"
              variant="outline"
              delay={0.2}
            />
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="border-t border-border/20 bg-gradient-to-b from-background/50 to-background py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              className="mb-10 text-center text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Frequently asked questions
            </motion.h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="trial">
                <AccordionTrigger>Is there a free trial?</AccordionTrigger>
                <AccordionContent>
                  Yes. Every paid plan starts with a 14-day free trial. You can also use the
                  Starter plan for free indefinitely.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="change-plan">
                <AccordionTrigger>Can I change plans later?</AccordionTrigger>
                <AccordionContent>
                  Absolutely. You can upgrade or downgrade at any time, and changes take effect on
                  your next billing cycle.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="cancel">
                <AccordionTrigger>How do I cancel?</AccordionTrigger>
                <AccordionContent>
                  You can cancel your subscription from your workspace settings at any time. No
                  cancellation fees or hidden charges.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="data">
                <AccordionTrigger>Where is my data stored?</AccordionTrigger>
                <AccordionContent>
                  Your data is stored in secure, SOC 2 compliant data centers with encryption at
                  rest and in transit.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            className="rounded-3xl border border-white/10 bg-secondary/40 backdrop-blur-xl p-8 text-center sm:p-12 lg:p-16 overflow-hidden relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -z-10" />
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Ready to bring clarity to your work?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Join hundreds of teams who have simplified the way they manage projects.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90"
              >
                Start your free trial
              </Button>
              <Button size="lg" variant="outline">
                Talk to sales
              </Button>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Enhanced Footer */}
      <EnhancedFooter />
    </div>
  );
}

function StepCard({ step, title, description, icon, delay }: { step: string; title: string; description: string; icon?: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      className="relative rounded-xl border border-border/50 bg-gradient-to-br from-background to-background/50 p-6 hover:border-blue-500/50 transition-all duration-300 group"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay || 0 }}
      viewport={{ once: true }}
    >
      {icon && (
        <motion.div
          className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          {icon}
        </motion.div>
      )}
      <span className="text-sm font-semibold text-primary group-hover:text-primary transition-colors">Step {step}</span>
      <h3 className="mt-3 text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-muted-foreground group-hover:text-muted-foreground/80 transition-colors">{description}</p>
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary group-hover:w-full transition-all duration-300" />
    </motion.div>
  );
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  variant,
  delay = 0,
}: {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  variant: "outline" | "highlight";
  delay?: number;
}) {
  const isHighlight = variant === "highlight";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      whileHover={{ y: -5 }}
    >
      <Card
        className={`flex flex-col border-border/50 h-full ${isHighlight ? "border-2 border-blue-500 bg-gradient-to-b from-blue-500/10 to-background shadow-lg shadow-blue-500/20" : "bg-background/50 hover:border-white/20 transition-colors"}`}
      >
        <CardContent className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold text-foreground">{name}</h3>
          <div className="mt-4 flex items-baseline">
            <span className="text-4xl font-semibold tracking-tight text-foreground">{price}</span>
            {period && <span className="ml-1 text-sm text-muted-foreground">{period}</span>}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          <ul className="mt-6 flex-1 space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                {feature}
              </li>
            ))}
          </ul>
          <MagneticButton
            className="mt-8 w-full"
            variant={isHighlight ? "default" : "outline"}
          >
            {cta}
          </MagneticButton>
        </CardContent>
      </Card>
    </motion.div>
  );
}

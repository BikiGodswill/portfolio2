"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { HiCode, HiLightningBolt, HiPuzzle, HiHeart } from "react-icons/hi";
import Image from "next/image";

const values = [
  {
    icon: HiCode,
    title: "Clean Code",
    desc: "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: HiLightningBolt,
    title: "Performance",
    desc: "Every millisecond counts. Obsessed with fast, fluid experiences.",
  },
  {
    icon: HiPuzzle,
    title: "Problem Solver",
    desc: "Breaking complex problems into elegant, simple solutions.",
  },
  {
    icon: HiHeart,
    title: "Passion Driven",
    desc: "Genuinely love what I do — it shows in every line of code.",
  },
];

const timeline = [
  {
    year: "2022",
    title: "Started Coding",
    desc: "Fell in love with HTML & CSS. Built my first website.",
  },
  {
    year: "2023",
    title: "JavaScript Journey",
    desc: "Deep dived into JS, discovered the power of dynamic web apps.",
  },
  {
    year: "2024",
    title: "React & Next.js",
    desc: "Mastered modern frameworks, shipped production-grade apps.",
  },
  {
    year: "2025",
    title: "Full-Stack",
    desc: "Expanded to backend & databases. Supabase became my go-to.",
  },
  {
    year: "Now",
    title: "Building & Growing",
    desc: "Freelancing, building products, helping businesses grow online.",
  },
];

function FadeIn({ children, delay = 0, direction = "up" }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 30 : direction === "down" ? -30 : 0,
      x: direction === "left" ? 30 : direction === "right" ? -30 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section
      id="about"
      className="relative section-padding bg-ink-soft overflow-hidden"
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-accent text-sm font-mono font-medium tracking-widest uppercase mb-3">
              01. About
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-4">
              Who I Am
            </h2>
            <p className="text-text-secondary max-w-xl text-lg">
              A passionate developer with a love for crafting exceptional
              digital experiences.
            </p>
            <div className="mt-4 w-16 h-1 rounded-full bg-gradient-to-r from-accent to-accent/0" />
          </div>
        </FadeIn>

        {/* Main Grid: Image + Bio */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image Side */}
          <FadeIn direction="right">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden glow-border shadow-card">
                <img
                  src="https://images.unsplash.com/photo-1605379399642-870262d3d051?w=700&q=80"
                  alt="Developer workspace"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

                {/* Overlay badge */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass rounded-2xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-accent text-xl font-black">5</span>
                    </div>
                    <div>
                      <p className="text-text-primary font-bold">
                        Years of Experience
                      </p>
                      <p className="text-text-muted text-sm">
                        Building on the web
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative dots */}
              <div
                className="absolute -top-4 -left-4 w-20 h-20 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #6EE7B7 1px, transparent 1px)",
                  backgroundSize: "8px 8px",
                }}
              />
            </div>
          </FadeIn>

          {/* Bio Side */}
          <div className="flex flex-col gap-6">
            <FadeIn delay={0.1}>
              <h3 className="text-3xl font-extrabold text-text-primary leading-tight">
                Crafting digital experiences that{" "}
                <span className="text-gradient-accent">make a difference</span>
              </h3>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-text-secondary text-base leading-relaxed">
                I&apos;m Biki God&apos;s will, a full-stack web developer based in Buea, Cameroon. With over 5 years of experience building web
                applications, I specialize in creating fast, accessible, and
                visually stunning products using modern technologies.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-text-secondary text-base leading-relaxed">
                My journey started with a burning curiosity for how websites
                work. Today, I help businesses and startups transform their
                ideas into powerful digital products — from sleek landing pages
                to complex full-stack applications.
              </p>
            </FadeIn>

            {/* Quick facts */}
            <FadeIn delay={0.4}>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Based in", "Buea, Cameroon"],
                  ["Focus", "Web Development"],
                  ["Stack", "Next.js + Supabase"],
                  ["Style", "Minimal & Modern"],
                ].map(([key, val]) => (
                  <div key={key} className="flex items-start gap-2">
                    <span className="text-accent text-sm mt-0.5">▸</span>
                    <div>
                      <span className="text-text-muted text-xs block">
                        {key}
                      </span>
                      <span className="text-text-primary text-sm font-medium">
                        {val}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <motion.button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-shine self-start flex items-center gap-2 px-6 py-3 bg-accent text-ink font-bold rounded-xl shadow-glow-sm hover:shadow-glow text-sm transition-all duration-300"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
              >
                Let&apos;s Talk →
              </motion.button>
            </FadeIn>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {values.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <motion.div
                className="p-5 rounded-2xl bg-surface border border-border hover:border-accent/30 hover:bg-surface-soft transition-all duration-300 group cursor-default"
                whileHover={{ y: -4 }}
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center mb-4 transition-all duration-300">
                  <item.icon className="text-accent" size={20} />
                </div>
                <h4 className="text-text-primary font-bold mb-2">
                  {item.title}
                </h4>
                <p className="text-text-muted text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Timeline */}
        <FadeIn>
          <h3 className="text-2xl font-bold text-text-primary text-center mb-10">
            My Journey
          </h3>
        </FadeIn>
        <div ref={ref} className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent -translate-x-1/2 hidden md:block" />

          <div className="flex flex-col gap-6">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  delay: i * 0.1,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`flex items-center gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div
                  className={`md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}
                >
                  <div className="p-4 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-300">
                    <span className="text-accent text-xs font-mono font-bold">
                      {item.year}
                    </span>
                    <h4 className="text-text-primary font-bold mt-1">
                      {item.title}
                    </h4>
                    <p className="text-text-muted text-sm mt-1">{item.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-4 h-4 rounded-full bg-accent shadow-glow-sm border-2 border-ink flex-shrink-0 z-10 relative" />
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi";
import { FaCode, FaRocket, FaStar } from "react-icons/fa";
import Image from "next/image";
import image from "../public/image.png";

const roles = [
  "Web Developer",
  "UI/UX Craftsman",
  "Next.js Expert",
  "Problem Solver",
];

const floatingCards = [
  { icon: FaCode, label: "Clean Code", value: "5+ Years", delay: 0 },
  { icon: FaRocket, label: "Projects", value: "30+ Built", delay: 0.2 },
  { icon: FaStar, label: "Rating", value: "5.0 Stars", delay: 0.4 },
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = isDeleting ? 60 : 100;
    const endPause = displayText === role ? 2000 : 0;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === role) {
        setTimeout(() => setIsDeleting(true), endPause);
        return;
      }
      if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
        return;
      }
      setDisplayText(
        isDeleting
          ? role.slice(0, displayText.length - 1)
          : role.slice(0, displayText.length + 1),
      );
    }, endPause || timeout);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRole]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden grid-pattern"
    >
      {/* Background Orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-ink/50 to-ink pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text Content */}
          <div className="flex flex-col gap-6">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-start"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                Available for work
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
                <span className="text-text-primary">Hi, I&apos;m</span>
                <br />
                <span className="text-gradient">Biki God&apos;s Will</span>
              </h1>
              <div className="mt-3 text-2xl sm:text-3xl font-bold text-text-secondary h-10 flex items-center">
                <span className="text-accent">—&nbsp;</span>
                <span>{displayText}</span>
                <span className="typewriter-cursor ml-1" />
              </div>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-text-secondary text-lg leading-relaxed max-w-xl"
            >
              I build modern, scalable web applications with precision and
              passion. From pixel-perfect interfaces to robust full-stack
              solutions — let&apos;s create something{" "}
              <span className="text-accent font-semibold">extraordinary</span>. Based in Buea, Cameroon.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={scrollToProjects}
                className="btn-shine flex items-center gap-2 px-6 py-3.5 bg-accent text-ink font-bold rounded-xl shadow-glow hover:shadow-glow text-sm sm:text-base transition-all duration-300"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                View Projects
                <HiArrowDown className="rotate-[-45deg]" size={18} />
              </motion.button>
              <motion.button
                onClick={scrollToContact}
                className="flex items-center gap-2 px-6 py-3.5 bg-transparent border border-border text-text-primary font-semibold rounded-xl hover:border-accent/50 hover:bg-accent/5 text-sm sm:text-base transition-all duration-300"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                Contact Me
              </motion.button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-8 pt-4"
            >
              {[
                { num: "30+", label: "Projects" },
                { num: "5+", label: "Years Exp." },
                { num: "20+", label: "Clients" },
              ].map(({ num, label }) => (
                <div key={label} className="flex flex-col">
                  <span className="text-2xl font-extrabold text-gradient-accent">
                    {num}
                  </span>
                  <span className="text-text-muted text-xs font-medium mt-0.5">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Profile Image + Cards */}
          <div className="relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Glow behind image */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-radial from-accent/20 via-transparent to-transparent blur-3xl scale-110" />

              {/* Image container */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 glow-border rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-mesh" />
                <Image
                  src={image}
                  alt="Biki God's Will - Web Developer"
                  className="w-full h-full object-cover object-top"
                  
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
              </div>

              {/* Floating Cards */}
              {floatingCards.map(({ icon: Icon, label, value, delay }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20, x: i % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + delay }}
                  className={`absolute glass rounded-2xl p-3 flex items-center gap-3 shadow-card border border-white/5 ${
                    i === 0
                      ? "-left-8 top-8"
                      : i === 1
                        ? "-right-8 bottom-16"
                        : "-left-6 bottom-6"
                  }`}
                  style={{
                    animation: `float ${6 + i}s ease-in-out infinite`,
                    animationDelay: `${delay}s`,
                  }}
                >
                  <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-accent" size={14} />
                  </div>
                  <div>
                    <p className="text-text-muted text-xs">{label}</p>
                    <p className="text-text-primary text-sm font-bold">
                      {value}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-[2.5rem] border border-accent/10 animate-spin-slow pointer-events-none" />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-text-muted cursor-pointer hover:text-accent transition-colors"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span className="text-xs font-medium tracking-widest uppercase">
              Scroll
            </span>
            <HiArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

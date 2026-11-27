"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion, AnimatePresence } from "framer-motion";
import { HiExternalLink, HiCode } from "react-icons/hi";
import { FaReact, FaNodeJs } from "react-icons/fa";
import novaCargoImg from "../public/novacargo.jpeg";
import dashPulseImg from "../public/dashpulse.png";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiSupabase,
  SiStripe,
  SiMongodb,
} from "react-icons/si";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "ShopNow E-Commerce",
    category: "Full-Stack App",
    description:
      "A full-featured e-commerce platform with product management, cart functionality, secure checkout via Stripe, and real-time inventory tracking. Built for performance and scale.",
    image:
      "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=800&q=80",
    tech: [
      { icon: SiNextdotjs, name: "Next.js", color: "#fff" },
      { icon: FaReact, name: "React", color: "#61DAFB" },
      { icon: SiSupabase, name: "Supabase", color: "#3ECF8E" },
      { icon: SiStripe, name: "Stripe", color: "#635BFF" },
      { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
    ],
    liveUrl: "#",
    featured: true,
    gradient: "from-purple-500/20 to-blue-500/10",
    accent: "#8B5CF6",
  },
  {
    id: 2,
    title: "Novacargo — Parcel Tracking",
    category: "Web Application",
    description:
      "Real-time parcel tracking system with live status updates, email notifications, route visualization, and a clean dashboard for both senders and recipients.",
    image: novaCargoImg.src,
    tech: [
      { icon: SiNextdotjs, name: "Next.js", color: "#fff" },
      { icon: FaNodeJs, name: "Node.js", color: "#339933" },
      { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
      { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
    ],
    liveUrl: "https://novacargo-tawny.vercel.app/",
    featured: true,
    gradient: "from-green-500/20 to-teal-500/10",
    accent: "#10B981",
  },
  {
    id: 3,
    title: "DevFolio — Portfolio Builder",
    category: "SaaS Tool",
    description:
      "A dynamic portfolio website builder for developers. Customize layouts, add projects, and deploy in minutes. Features dark/light mode and custom domain support.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    tech: [
      { icon: FaReact, name: "React", color: "#61DAFB" },
      { icon: SiNextdotjs, name: "Next.js", color: "#fff" },
      { icon: SiSupabase, name: "Supabase", color: "#3ECF8E" },
      { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
    ],
    liveUrl: "#",
    featured: false,
    gradient: "from-accent/20 to-cyan-500/10",
    accent: "#6EE7B7",
  },
  {
    id: 4,
    title: "DashPulse Analytics",
    category: "Dashboard",
    description:
      "A business analytics dashboard featuring real-time data visualization, customizable widgets, revenue tracking, and detailed user engagement metrics.",
    image: dashPulseImg.src,
    tech: [
      { icon: FaReact, name: "React", color: "#61DAFB" },
      { icon: SiSupabase, name: "Supabase", color: "#3ECF8E" },
      { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
    ],
    liveUrl: "https://dashpulse-sandy.vercel.app",
    featured: false,
    gradient: "from-orange-500/20 to-red-500/10",
    accent: "#F97316",
  },
];

function FadeIn({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      id="projects"
      className="relative section-padding bg-ink-soft overflow-hidden"
    >
      <div className="absolute inset-0 grid-pattern opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-accent text-sm font-mono font-medium tracking-widest uppercase mb-3">
              03. Projects
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-4">
              Featured Work
            </h2>
            <p className="text-text-secondary max-w-xl text-lg">
              A selection of projects I&apos;ve built with passion, precision,
              and purpose.
            </p>
            <div className="mt-4 w-16 h-1 rounded-full bg-gradient-to-r from-accent to-accent/0" />
          </div>
        </FadeIn>

        {/* Featured Projects (large cards) */}
        <div className="flex flex-col gap-8 mb-10">
          {projects
            .filter((p) => p.featured)
            .map((project, i) => (
              <FadeIn key={project.id} delay={i * 0.1}>
                <motion.div
                  className="project-card group relative rounded-3xl overflow-hidden bg-surface border border-border cursor-pointer"
                  onHoverStart={() => setHoveredId(project.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  whileHover={{ y: -6 }}
                  style={{
                    boxShadow:
                      hoveredId === project.id
                        ? `0 20px 60px ${project.accent}20`
                        : "",
                  }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60`}
                  />

                  <div className="relative grid lg:grid-cols-2 gap-0">
                    {/* Image */}
                    <div
                      className={`relative overflow-hidden h-64 lg:h-auto ${i % 2 !== 0 ? "lg:order-last" : ""}`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-surface/0 to-surface/80 hidden lg:block" />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-surface/0 lg:hidden" />

                      {/* Category badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-ink/80 backdrop-blur-sm text-text-secondary border border-border">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 lg:p-10 flex flex-col justify-center">
                      <h3 className="text-2xl lg:text-3xl font-extrabold text-text-primary mb-3 group-hover:text-gradient-accent transition-all duration-300">
                        {project.title}
                      </h3>
                      <p className="text-text-secondary leading-relaxed mb-6 text-sm lg:text-base">
                        {project.description}
                      </p>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech.map(({ icon: Icon, name, color }) => (
                          <div
                            key={name}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-ink/50 border border-border text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
                          >
                            <Icon size={12} style={{ color }} />
                            {name}
                          </div>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-3">
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-shine flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl text-ink transition-all duration-300"
                          style={{ backgroundColor: project.accent }}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                        >
                          <HiExternalLink size={16} />
                          View Project
                        </motion.a>
                        <motion.a
                          href="#"
                          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-border text-text-secondary hover:border-accent/40 hover:text-text-primary transition-all duration-300"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                        >
                          <HiCode size={16} />
                          Source
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
        </div>

        {/* Other Projects (grid) */}
        <div className="grid sm:grid-cols-2 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project, i) => (
              <FadeIn key={project.id} delay={i * 0.1}>
                <motion.div
                  className="project-card group relative rounded-2xl overflow-hidden bg-surface border border-border cursor-pointer h-full"
                  whileHover={{ y: -6 }}
                  style={{
                    boxShadow:
                      hoveredId === project.id
                        ? `0 16px 40px ${project.accent}20`
                        : "",
                  }}
                  onHoverStart={() => setHoveredId(project.id)}
                  onHoverEnd={() => setHoveredId(null)}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50`}
                  />

                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-ink/80 backdrop-blur-sm text-text-secondary border border-border">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="relative p-6 flex flex-col gap-3">
                    <h3 className="text-xl font-extrabold text-text-primary group-hover:text-gradient-accent transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map(({ icon: Icon, name, color }) => (
                        <div
                          key={name}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-ink/50 border border-border text-xs text-text-muted"
                        >
                          <Icon size={10} style={{ color }} />
                          {name}
                        </div>
                      ))}
                    </div>

                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine mt-2 flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl text-ink w-fit transition-all duration-300"
                      style={{ backgroundColor: project.accent }}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <HiExternalLink size={14} />
                      View Project
                    </motion.a>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
        </div>

        {/* View all CTA */}
        <FadeIn delay={0.2}>
          <div className="flex justify-center mt-12">
            <motion.a
              href="#"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-text-secondary hover:border-accent/40 hover:text-accent hover:bg-accent/5 text-sm font-semibold transition-all duration-300"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              View All Projects →
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

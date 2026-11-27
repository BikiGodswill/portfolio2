"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiSupabase,
  SiNodedotjs,
  SiTailwindcss,
  SiGit,
  SiFigma,
  SiVercel,
  SiPostgresql,
} from "react-icons/si";

const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26", level: 98 },
      { name: "CSS3", icon: SiCss, color: "#1572B6", level: 95 },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", level: 92 },
      { name: "React", icon: SiReact, color: "#61DAFB", level: 90 },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF", level: 88 },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#06B6D4",
        level: 95,
      },
    ],
  },
  {
    category: "Backend & Tools",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933", level: 80 },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E", level: 85 },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", level: 75 },
      { name: "Git", icon: SiGit, color: "#F05032", level: 90 },
      { name: "Figma", icon: SiFigma, color: "#F24E1E", level: 78 },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF", level: 92 },
    ],
  },
];

function FadeIn({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function SkillBar({ name, level, color, inView, delay }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="text-text-secondary text-sm font-medium">{name}</span>
        <span className="text-text-muted text-xs font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-surface-soft rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref: barsRef, inView: barsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id="skills"
      className="relative section-padding bg-ink overflow-hidden"
    >
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Accent orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-accent text-sm font-mono font-medium tracking-widest uppercase mb-3">
              02. Skills
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-4">
              My Tech Stack
            </h2>
            <p className="text-text-secondary max-w-xl text-lg">
              Technologies I use to build exceptional products from concept to
              deployment.
            </p>
            <div className="mt-4 w-16 h-1 rounded-full bg-gradient-to-r from-accent to-accent/0" />
          </div>
        </FadeIn>

        {/* Icon Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
          {skillGroups
            .flatMap((g) => g.skills)
            .map((skill, i) => (
              <FadeIn key={skill.name} delay={i * 0.05}>
                <motion.div
                  className="skill-badge flex flex-col items-center gap-3 p-5 rounded-2xl bg-surface border border-border hover:border-accent/30 group cursor-default"
                  whileHover={{ y: -6, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{ backgroundColor: `${skill.color}15` }}
                  >
                    <skill.icon
                      size={26}
                      style={{ color: skill.color }}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <span className="text-text-secondary text-xs font-medium text-center group-hover:text-text-primary transition-colors">
                    {skill.name}
                  </span>
                  {/* Level dot */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <div
                        key={j}
                        className="w-1 h-1 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor:
                            j < Math.round(skill.level / 20)
                              ? skill.color
                              : "rgba(255,255,255,0.1)",
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
        </div>

        {/* Skill Bars by Category */}
        <div ref={barsRef} className="grid md:grid-cols-2 gap-10">
          {skillGroups.map((group, gi) => (
            <FadeIn key={group.category} delay={gi * 0.1}>
              <div className="p-6 rounded-3xl bg-surface border border-border">
                <h3 className="text-text-primary font-bold text-lg mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  {group.category}
                </h3>
                <div className="flex flex-col gap-5">
                  {group.skills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      {...skill}
                      inView={barsInView}
                      delay={gi * 0.1 + i * 0.08}
                    />
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Extra learning strip */}
        <FadeIn delay={0.2}>
          <div className="mt-12 p-6 rounded-2xl border border-dashed border-accent/20 bg-accent/3 flex items-center gap-4 flex-wrap">
            <span className="text-accent text-sm font-mono font-medium">
              Currently Learning:
            </span>
            {["TypeScript", "GraphQL", "Docker", "AWS", "React Native"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20"
                >
                  {tech}
                </span>
              ),
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

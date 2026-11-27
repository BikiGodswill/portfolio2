"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";
import { HiMail, HiLocationMarker, HiClock } from "react-icons/hi";

const contactCards = [
  {
    icon: FaWhatsapp,
    platform: "WhatsApp",
    handle: "+237 675-229-819",
    desc: "Fastest way to reach me",
    href: "https://wa.me/237675229819",
    color: "#22C55E",
    bg: "from-green-500/15 to-green-500/5",
    border: "border-green-500/20 hover:border-green-500/50",
    shadow: "0 0 30px rgba(34,197,94,0.15)",
  },
  {
    icon: FaInstagram,
    platform: "Instagram",
    handle: "@godswill  biki",
    desc: "Design & dev snippets",
    href: "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=sg8ag82",
    color: "#E1306C",
    bg: "from-pink-500/15 to-purple-500/5",
    border: "border-pink-500/20 hover:border-pink-500/50",
    shadow: "0 0 30px rgba(225,48,108,0.15)",
  },
  {
    icon: FaFacebook,
    platform: "Facebook",
    handle: "Biki God's Will Betha",
    desc: "Tech updates & insights",
    href: "https://www.facebook.com/share/1JF2WD2Tik/",
    color: "#1877F2",
    bg: "from-blue-500/15 to-blue-500/5",
    border: "border-blue-500/20 hover:border-blue-500/50",
    shadow: "0 0 30px rgba(24,119,242,0.15)",
  },
];

const infoItems = [
  { icon: HiMail, label: "Email", value: "bikigodswill25@gmail.com" },
  { icon: HiLocationMarker, label: "Location", value: "Remote / Worldwide" },
  { icon: HiClock, label: "Response", value: "Within 24 hours" },
];

function FadeIn({ children, delay = 0, direction = "up" }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 30 : 0,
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

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative section-padding bg-ink overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-accent/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-accent text-sm font-mono font-medium tracking-widest uppercase mb-3">
              04. Contact
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-4">
              Let&apos;s Work Together
            </h2>
            <p className="text-text-secondary max-w-xl text-lg">
              Have a project in mind? I&apos;d love to hear about it. Reach out
              via any channel below.
            </p>
            <div className="mt-4 w-16 h-1 rounded-full bg-gradient-to-r from-accent to-accent/0" />
          </div>
        </FadeIn>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left: Info Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <FadeIn direction="right">
              <div className="p-6 rounded-2xl bg-surface border border-border">
                <h3 className="text-text-primary font-bold text-lg mb-5">
                  Get In Touch
                </h3>
                <div className="flex flex-col gap-5">
                  {infoItems.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="text-accent" size={18} />
                      </div>
                      <div>
                        <p className="text-text-muted text-xs mb-0.5">
                          {label}
                        </p>
                        <p className="text-text-primary text-sm font-medium">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.1}>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-transparent border border-accent/20">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">👋</span>
                  <div>
                    <h4 className="text-text-primary font-bold mb-1">
                      Open to Opportunities
                    </h4>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      Whether it&apos;s a freelance gig, full-time role, or
                      collaboration — I&apos;m all ears. Let&apos;s build
                      something great.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Availability indicator */}
            <FadeIn direction="right" delay={0.2}>
              <div className="flex items-center gap-3 px-5 py-3.5 rounded-xl border border-green-500/20 bg-green-500/5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                </span>
                <span className="text-text-secondary text-sm">
                  Currently{" "}
                  <span className="text-green-400 font-semibold">
                    available
                  </span>{" "}
                  for new projects
                </span>
              </div>
            </FadeIn>
          </div>

          {/* Right: Contact Cards */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {contactCards.map((card, i) => (
              <FadeIn key={card.platform} delay={i * 0.1}>
                <motion.a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-br ${card.bg} border ${card.border} transition-all duration-400 no-underline`}
                  whileHover={{ y: -4, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    transition:
                      "box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow = card.shadow)
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "")}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{ backgroundColor: `${card.color}20` }}
                  >
                    <card.icon size={26} style={{ color: card.color }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-text-primary font-bold text-base">
                          {card.platform}
                        </p>
                        <p className="text-text-secondary text-sm">
                          {card.handle}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className="text-text-muted text-xs hidden sm:block">
                          {card.desc}
                        </span>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border border-border text-text-muted group-hover:border-opacity-50 transition-all duration-300"
                    style={{ borderColor: `${card.color}40` }}
                    animate={{ x: 0 }}
                    whileHover={{ x: 3 }}
                  >
                    <span style={{ color: card.color }}>→</span>
                  </motion.div>
                </motion.a>
              </FadeIn>
            ))}

            {/* Bottom CTA */}
            <FadeIn delay={0.35}>
              <div className="text-center pt-4">
                <p className="text-text-muted text-sm mb-4">Prefer email?</p>
                <motion.a
                  href="mailto:bikigodswill25@gmail.com"
                  className="btn-shine inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-ink font-bold rounded-xl shadow-glow hover:shadow-glow transition-all duration-300 text-sm"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <HiMail size={18} />
                  Send Email
                </motion.a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaFacebook, FaGithub } from "react-icons/fa";
import { HiArrowUp } from "react-icons/hi";

const socialLinks = [
  {
    icon: FaWhatsapp,
    href: "https://wa.me/237675229819",
    label: "WhatsApp",
    color: "#22C55E",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=sg8ag82",
    label: "Instagram",
    color: "#E1306C",
  },
  {
    icon: FaFacebook,
    href: "https://www.facebook.com/share/1JF2WD2Tik/",
    label: "Facebook",
    color: "#1877F2",
  },
  {
    icon: FaGithub,
    href: "https://github.com",
    label: "GitHub",
    color: "#F0F0FF",
  },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (href) => {
    const id = href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-ink border-t border-border overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-glow-sm">
                <span className="text-ink font-black text-sm font-mono">
                  BG
                </span>
              </div>
              <span className="font-bold text-xl text-text-primary">
                Biki God&apos;swill <span className="text-accent">.</span>
              </span>
            </motion.div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Building modern, scalable web applications with passion and
              precision. Available for freelance projects worldwide.
            </p>
            <div className="flex gap-3 mt-1">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-surface border border-border flex items-center justify-center text-text-muted transition-all duration-200"
                  whileHover={{
                    y: -3,
                    scale: 1.1,
                    borderColor: `${color}50`,
                    color,
                  }}
                  whileTap={{ scale: 0.9 }}
                  style={{ transition: "color 0.2s, border-color 0.2s" }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-text-primary font-bold text-sm mb-5 tracking-wide">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-text-muted text-sm hover:text-accent transition-colors duration-200 flex items-center gap-1.5 group"
                    whileHover={{ x: 4 }}
                  >
                    <span className="w-1 h-1 rounded-full bg-accent/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-text-primary font-bold text-sm mb-5 tracking-wide">
              Contact
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                {
                  label: "bikigodswill25@gmail.com",
                  href: "mailto:bikigodswill25@gmail.com",
                },
                {
                  label: "wa.me/+237675229819",
                  href: "https://wa.me/237675229819",
                },
                { label: "Remote / Worldwide", href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-text-muted text-sm hover:text-accent transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Biki God&apos;s will. Crafted with ❤️
            using Next.js & Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-text-muted text-xs">
              Built for the web of tomorrow
            </span>
            <motion.button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
              whileHover={{ y: -2, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Back to top"
            >
              <HiArrowUp size={14} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}

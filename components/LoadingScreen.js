"use client";

import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-ink flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center shadow-glow"
        >
          <span className="text-ink font-black text-2xl font-mono">BG</span>
        </motion.div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 200 }}
          transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
          onAnimationComplete={onComplete}
          className="h-0.5 bg-gradient-to-r from-accent via-accent/60 to-transparent rounded-full"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-text-muted text-xs font-mono tracking-widest"
        >
          LOADING PORTFOLIO...
        </motion.p>
      </div>
    </motion.div>
  );
}

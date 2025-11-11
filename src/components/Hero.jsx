import React from "react";
import { motion } from "framer-motion";
import ParticleBackground from "../animations/particleBackground";

const buttonVariants = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [1, 0.7, 1],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  },
  tap: {
    scale: 0.95
  }
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center h-screen overflow-hidden bg-gradient-to-br from-darkBg via-primary to-secondary"
      aria-label="Seção Hero"
    >
      <ParticleBackground />
      <div className="relative z-10 text-center max-w-3xl px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4 drop-shadow-lg">
          Automação e IA para transformar seu negócio
        </h1>
        <p className="text-lg sm:text-xl text-textSecondary mb-8 drop-shadow-md">
          Impulsione eficiência, inovação e crescimento com soluções sob medida.
        </p>
        <motion.button
          type="button"
          aria-label="Solicitar Automação"
          className="rounded-full bg-primary px-8 py-4 text-lg font-semibold text-darkBg shadow-lg hover:bg-accent focus:outline-none focus:ring-4 focus:ring-primary/50"
          variants={buttonVariants}
          animate="animate"
          whileTap="tap"
        >
          Solicitar Automação
        </motion.button>
      </div>
    </section>
  );
}

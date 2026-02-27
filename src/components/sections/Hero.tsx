"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-dark bg-grain">
      {/* Subtle diagonal line pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "repeating-linear-gradient(135deg, transparent, transparent 50px, rgba(212,160,23,0.02) 50px, rgba(212,160,23,0.02) 51px)",
        }}
      />

      {/* Strong diagonal accent line */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[200%] h-[2px] bg-accent/20 origin-top-right"
        style={{ transform: "rotate(-25deg)", top: "30%" }}
      />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col justify-center items-center text-center min-h-screen px-4 relative z-10"
      >
        <motion.span
          variants={item}
          className="text-xs uppercase tracking-[0.2em] font-bold bg-accent/10 border border-accent/30 rounded-sm px-4 py-1.5 text-accent"
        >
          Revolutionary Metal Pretreatment
        </motion.span>

        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold mt-6"
        >
          <span className="text-white">Instant </span>
          <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
            Phosphating.
          </span>
          <br />
          <span className="text-white">Zero Compromise.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-lg lg:text-xl text-muted max-w-2xl mt-6"
        >
          The 3-in-1 solution that degreases, derusts, and phosphates in a
          single step. No tanks. No heat. No effluents.
        </motion.p>

        <motion.div variants={item} className="mt-8 flex gap-4 flex-wrap justify-center">
          <Button
            variant="primary"
            href={`https://wa.me/${company.whatsapp}`}
            icon={<Phone className="w-4 h-4" />}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </Button>
          <Button variant="secondary" href="#products">
            Explore Products
          </Button>
        </motion.div>
      </motion.div>

      {/* Stats bar */}
      <div className="absolute bottom-0 w-full bg-[#1A1A1A] border-t border-[#2A2A2A] py-4 sm:py-6 z-10">
        <div className="flex justify-center gap-6 sm:gap-8 md:gap-16 flex-wrap px-4">
          {company.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

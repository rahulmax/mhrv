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
    <section className="relative min-h-screen overflow-hidden bg-sage">
      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col justify-center items-center text-center min-h-screen px-4 relative z-10"
      >
        <motion.span
          variants={item}
          className="text-xs uppercase tracking-[0.2em] font-bold bg-green/20 rounded-full px-4 py-1.5 text-green-dark"
        >
          Revolutionary Metal Pretreatment
        </motion.span>

        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold mt-6 tracking-tight"
        >
          <span className="text-dark">Instant </span>
          <span className="text-accent">
            Phosphating.
          </span>
          <br />
          <span className="text-dark">Zero Compromise.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-lg lg:text-xl text-muted-dark max-w-2xl mt-6"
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
      <div className="absolute bottom-0 w-full bg-green-dark py-4 sm:py-6 z-10">
        <div className="flex justify-center gap-6 sm:gap-8 md:gap-16 flex-wrap px-4">
          {company.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-light">{stat.value}</div>
              <div className="text-xs sm:text-sm text-green">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

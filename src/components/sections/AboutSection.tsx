"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description:
      "We uphold the highest standards of honesty and transparency in every transaction.",
  },
  {
    icon: Target,
    title: "Excellence",
    description:
      "We strive for perfection in curating and delivering premium property experiences.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "We anticipate market trends to offer forward-thinking investment opportunities.",
  },
  {
    icon: Heart,
    title: "Dedication",
    description:
      "Every client receives personalized attention and unwavering commitment to their goals.",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-28 lg:py-36 bg-white overflow-hidden"
    >
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-deep-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.3em] text-gold uppercase mb-4"
          >
            About Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-luxury-black tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Redefining Luxury
            <br />
            <span className="text-gradient-gold">Real Estate</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-luxury-black/55 leading-relaxed"
          >
            For over 15 years, Prestige Estates has been the trusted partner for
            discerning clients seeking exceptional properties. Our deep market
            knowledge and unrivaled network ensure every client finds their
            perfect home.
          </motion.p>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="group relative p-8 rounded-2xl bg-cream/50 border border-gold/10 hover:border-gold/25 hover:shadow-gold transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                <value.icon className="w-6 h-6 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-luxury-black mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-luxury-black/50 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

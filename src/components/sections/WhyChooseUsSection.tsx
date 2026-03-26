"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Globe, Clock } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "500+",
    label: "Properties Sold",
    description: "Luxury homes delivered to satisfied clients",
  },
  {
    icon: Users,
    value: "1,200+",
    label: "Happy Clients",
    description: "Trust built through exceptional service",
  },
  {
    icon: Globe,
    value: "30+",
    label: "Cities Covered",
    description: "Global reach with local expertise",
  },
  {
    icon: Clock,
    value: "15+",
    label: "Years of Excellence",
    description: "Industry leadership and innovation",
  },
];

const reasons = [
  "Exclusive access to off-market luxury properties worldwide",
  "Dedicated concierge service from first consultation to closing",
  "Data-driven market insights for informed investment decisions",
  "Industry-leading network of architects, designers, and developers",
  "White-glove property management for your peace of mind",
  "Proven track record with over $2 billion in transactions",
];

export default function WhyChooseUsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-28 lg:py-36 bg-luxury-black overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-deep-blue/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.3em] text-gold uppercase mb-4"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-white tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            The <span className="text-gradient-gold">Prestige</span>{" "}
            Difference
          </motion.h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="text-center p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm hover:border-gold/20 transition-all duration-500"
            >
              <stat.icon
                className="w-8 h-8 text-gold mx-auto mb-4"
                strokeWidth={1.5}
              />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-gold mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-white/40">{stat.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Reasons list */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                className="flex items-start gap-3 p-3"
              >
                <div className="shrink-0 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </div>
                <span className="text-sm text-white/70 leading-relaxed">
                  {reason}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Home, TrendingUp, Building, Settings } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Property Buying",
    description:
      "Access exclusive off-market listings and receive expert guidance through every step of acquiring your dream luxury property.",
    features: ["Off-market access", "Due diligence", "Negotiation expertise"],
  },
  {
    icon: TrendingUp,
    title: "Property Selling",
    description:
      "Maximize your property's value with our premium marketing strategies, global buyer network, and proven closing track record.",
    features: ["Premium staging", "Global marketing", "Top valuations"],
  },
  {
    icon: Building,
    title: "Investment Advisory",
    description:
      "Build and diversify your real estate portfolio with data-driven insights and access to high-yield investment opportunities.",
    features: ["Market analysis", "Portfolio strategy", "Risk management"],
  },
  {
    icon: Settings,
    title: "Property Management",
    description:
      "Preserve and enhance your property's value with our comprehensive management services, from maintenance to tenant relations.",
    features: ["24/7 maintenance", "Tenant screening", "Financial reporting"],
  },
];

function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [transform, setTransform] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale3d(1.02, 1.02, 1.02)`
    );
  };

  const handleMouseLeave = () => {
    setTransform("perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)");
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: "transform 0.3s ease" }}
      className={className}
    >
      {children}
    </div>
  );
}

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-28 lg:py-36 bg-cream overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.06)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.3em] text-gold uppercase mb-4"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-luxury-black tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Comprehensive{" "}
            <span className="text-gradient-gold">Solutions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-luxury-black/55 leading-relaxed"
          >
            From acquisition to management, we offer end-to-end services
            tailored for the luxury real estate market.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
            >
              <TiltCard className="h-full">
                <div className="group h-full p-8 lg:p-10 rounded-2xl bg-white border border-gold/10 hover:border-gold/25 shadow-luxury hover:shadow-gold transition-all duration-500">
                  <div className="flex items-start gap-5">
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-gold/15 to-gold/5 flex items-center justify-center group-hover:from-gold/25 group-hover:to-gold/10 transition-all duration-300">
                      <service.icon
                        className="w-7 h-7 text-gold"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-luxury-black mb-3">
                        {service.title}
                      </h3>
                      <p className="text-sm text-luxury-black/55 leading-relaxed mb-5">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((f) => (
                          <span
                            key={f}
                            className="px-3 py-1 text-xs font-medium text-gold-dark bg-gold/10 rounded-full"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

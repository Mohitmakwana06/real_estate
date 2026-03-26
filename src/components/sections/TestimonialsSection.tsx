"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alexander Sterling",
    role: "CEO, Sterling Capital",
    content:
      "Prestige Estates transformed our property search into an extraordinary experience. Their team's dedication and market expertise helped us find a penthouse that exceeded every expectation. Truly world-class service.",
    rating: 5,
  },
  {
    name: "Victoria Laurent",
    role: "Interior Designer",
    content:
      "Working with Prestige Estates was an absolute pleasure. Their understanding of luxury living and architectural excellence made finding my dream waterfront villa effortless. I couldn't recommend them more highly.",
    rating: 5,
  },
  {
    name: "James Worthington",
    role: "Investment Director",
    content:
      "The investment advisory team at Prestige Estates is unmatched. Their data-driven approach and deep market knowledge helped me build a diversified real estate portfolio that consistently outperforms.",
    rating: 5,
  },
  {
    name: "Sophia Chen",
    role: "Entrepreneur",
    content:
      "From the moment we engaged with Prestige Estates, I knew we were in exceptional hands. Their attention to detail, discretion, and commitment to excellence is unrivaled in the luxury real estate space.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
    }),
  };

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-28 lg:py-36 bg-white overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.3em] text-gold uppercase mb-4"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-luxury-black tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            What Our <span className="text-gradient-gold">Clients</span> Say
          </motion.h2>
        </div>

        {/* Testimonial slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative">
            {/* Quote icon */}
            <Quote
              className="absolute -top-4 -left-2 w-16 h-16 text-gold/10"
              strokeWidth={1}
            />

            <div className="min-h-[280px] flex items-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="w-full text-center px-8"
                >
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: testimonials[current].rating }).map(
                      (_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-gold text-gold"
                        />
                      )
                    )}
                  </div>

                  {/* Content */}
                  <p className="text-lg lg:text-xl text-luxury-black/70 leading-relaxed italic mb-8">
                    &ldquo;{testimonials[current].content}&rdquo;
                  </p>

                  {/* Author */}
                  <div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/30 to-deep-blue/20 mx-auto mb-3 flex items-center justify-center">
                      <span className="text-lg font-semibold text-luxury-black/60">
                        {testimonials[current].name[0]}
                      </span>
                    </div>
                    <div className="font-semibold text-luxury-black">
                      {testimonials[current].name}
                    </div>
                    <div className="text-sm text-luxury-black/50">
                      {testimonials[current].role}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-luxury-black/50 hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > current ? 1 : -1);
                      setCurrent(i);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? "bg-gold w-6"
                        : "bg-luxury-black/15 hover:bg-luxury-black/30"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-luxury-black/50 hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

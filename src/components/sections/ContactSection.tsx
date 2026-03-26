"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Phone, Mail, MapPin, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-28 lg:py-36 bg-cream overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-deep-blue/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.3em] text-gold uppercase mb-4"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-luxury-black tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Begin Your <span className="text-gradient-gold">Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-luxury-black/55 leading-relaxed"
          >
            Ready to find your dream property? Our team of luxury real estate
            experts is here to make it happen.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-6">
              {[
                {
                  icon: Phone,
                  label: "Call Us",
                  value: "+1 (555) 987-6543",
                  subtext: "Mon-Fri 9am to 6pm EST",
                },
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "hello@prestigeestates.com",
                  subtext: "We reply within 24 hours",
                },
                {
                  icon: MapPin,
                  label: "Visit Us",
                  value: "450 Park Avenue",
                  subtext: "New York, NY 10022",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-gold uppercase mb-1">
                      {item.label}
                    </div>
                    <div className="text-base font-medium text-luxury-black">
                      {item.value}
                    </div>
                    <div className="text-sm text-luxury-black/45">
                      {item.subtext}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-gold/10">
              <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/10 to-gold/10">
                <svg className="w-full h-full opacity-20" viewBox="0 0 400 200">
                  <defs>
                    <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-luxury-black/30" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-grid)" />
                  <circle cx="200" cy="100" r="6" fill="#C9A84C" opacity="0.8" />
                  <circle cx="200" cy="100" r="20" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.3" />
                  <circle cx="200" cy="100" r="40" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.15" />
                </svg>
              </div>
              <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-lg text-xs font-medium text-luxury-black/70">
                📍 450 Park Avenue, New York
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-luxury border border-gold/10">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-luxury-black mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-luxury-black/50 max-w-sm">
                    Thank you for reaching out. One of our luxury property
                    consultants will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-sm font-medium text-gold hover:text-gold-dark transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-wider text-luxury-black/60 uppercase mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="John Sterling"
                        className="w-full px-4 py-3 rounded-xl bg-cream/50 border border-gold/10 text-sm text-luxury-black placeholder:text-luxury-black/30 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold tracking-wider text-luxury-black/60 uppercase mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-cream/50 border border-gold/10 text-sm text-luxury-black placeholder:text-luxury-black/30 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold tracking-wider text-luxury-black/60 uppercase mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl bg-cream/50 border border-gold/10 text-sm text-luxury-black placeholder:text-luxury-black/30 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-wider text-luxury-black/60 uppercase mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your dream property..."
                      className="w-full px-4 py-3 rounded-xl bg-cream/50 border border-gold/10 text-sm text-luxury-black placeholder:text-luxury-black/30 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-luxury-black text-white rounded-xl text-sm font-semibold hover:bg-deep-blue disabled:opacity-60 transition-all duration-300 shadow-luxury hover:shadow-xl"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

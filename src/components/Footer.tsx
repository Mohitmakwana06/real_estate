"use client";

import { Building2 } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Team", href: "#about" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  Services: [
    { label: "Buy Property", href: "#services" },
    { label: "Sell Property", href: "#services" },
    { label: "Investments", href: "#services" },
    { label: "Management", href: "#services" },
  ],
  Resources: [
    { label: "Market Reports", href: "#" },
    { label: "Property Guide", href: "#" },
    { label: "Blog", href: "#" },
    { label: "FAQ", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-luxury-black text-white/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <Building2
                className="w-7 h-7 text-gold"
                strokeWidth={1.5}
              />
              <div className="flex flex-col">
                <span className="text-lg font-semibold tracking-wide text-white leading-5">
                  PRESTIGE
                </span>
                <span className="text-[10px] tracking-[0.3em] text-gold font-medium">
                  ESTATES
                </span>
              </div>
            </a>
            <p className="text-sm leading-relaxed max-w-sm mb-6">
              Setting the standard in luxury real estate since 2010. We connect
              discerning clients with extraordinary properties that define
              exceptional living.
            </p>
            <div className="flex gap-3">
              {["X", "In", "Ig", "Fb"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-xs font-semibold text-white/50 hover:text-gold hover:border-gold/30 transition-all duration-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/50 hover:text-gold transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Prestige Estates. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

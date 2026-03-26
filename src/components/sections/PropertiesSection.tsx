"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Bed, Bath, Maximize2, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const properties = [
  {
    title: "The Sapphire Penthouse",
    location: "Manhattan, New York",
    price: "$12,500,000",
    beds: 5,
    baths: 6,
    sqft: "8,200",
    tag: "Featured",
    image: "/images/property-penthouse.png",
  },
  {
    title: "Oceanview Villa Estate",
    location: "Malibu, California",
    price: "$28,750,000",
    beds: 7,
    baths: 9,
    sqft: "14,500",
    tag: "Exclusive",
    image: "/images/property-villa.png",
  },
  {
    title: "The Golden Residence",
    location: "Beverly Hills, California",
    price: "$18,900,000",
    beds: 6,
    baths: 7,
    sqft: "11,000",
    tag: "New Listing",
    image: "/images/property-mansion.png",
  },
  {
    title: "Skyline Tower Suite",
    location: "Miami Beach, Florida",
    price: "$8,250,000",
    beds: 4,
    baths: 5,
    sqft: "6,800",
    tag: "Premium",
    image: "/images/property-condo.png",
  },
  {
    title: "Heritage Manor Estate",
    location: "The Hamptons, New York",
    price: "$35,000,000",
    beds: 8,
    baths: 10,
    sqft: "18,000",
    tag: "Exclusive",
    image: "/images/property-estate.png",
  },
  {
    title: "The Crystal Bay Villa",
    location: "Aspen, Colorado",
    price: "$15,400,000",
    beds: 5,
    baths: 6,
    sqft: "9,500",
    tag: "Featured",
    image: "/images/property-penthouse.png",
  },
];

function PropertyCard({
  property,
  index,
  isInView,
}: {
  property: (typeof properties)[0];
  index: number;
  isInView: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <div className="relative rounded-2xl overflow-hidden bg-white border border-gold/10 hover:border-gold/25 shadow-luxury hover:shadow-gold transition-all duration-500">
        {/* Property image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className={`object-cover transition-transform duration-700 ${
              isHovered ? "scale-110" : "scale-100"
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/40 via-transparent to-transparent" />

          {/* Tag */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 bg-luxury-black/70 backdrop-blur-sm text-white text-[11px] font-semibold tracking-wider uppercase rounded-full">
              {property.tag}
            </span>
          </div>

          {/* Hover overlay */}
          <motion.div
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-luxury-black/20 flex items-center justify-center"
          >
            <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
              <ArrowUpRight className="w-5 h-5 text-luxury-black" />
            </div>
          </motion.div>
        </div>

        {/* Details */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-lg font-semibold text-luxury-black group-hover:text-deep-blue transition-colors">
                {property.title}
              </h3>
              <div className="flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span className="text-sm text-luxury-black/50">
                  {property.location}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xl font-bold text-gradient-gold">
                {property.price}
              </span>
            </div>
          </div>

          <div className="h-px bg-gold/10 my-4" />

          <div className="flex items-center gap-5 text-sm text-luxury-black/50">
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-gold/60" />
              <span>{property.beds} Beds</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-gold/60" />
              <span>{property.baths} Baths</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-4 h-4 text-gold/60" />
              <span>{property.sqft} sqft</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PropertiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="properties"
      ref={ref}
      className="relative py-28 lg:py-36 bg-cream overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-semibold tracking-[0.3em] text-gold uppercase mb-4"
          >
            Our Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-luxury-black tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Featured{" "}
            <span className="text-gradient-gold">Properties</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-luxury-black/55 leading-relaxed"
          >
            Explore our handpicked selection of extraordinary properties,
            each representing the pinnacle of luxury living.
          </motion.p>
        </div>

        {/* Properties grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {properties.map((property, i) => (
            <PropertyCard
              key={property.title}
              property={property}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

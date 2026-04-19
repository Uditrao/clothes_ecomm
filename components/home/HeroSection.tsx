"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Luxury Fashion Hero"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/20" /> {/* Subtle overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block font-accent text-xs md:text-sm tracking-[0.4em] text-white/90 uppercase mb-6"
        >
          New Collection — SS25
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-6xl md:text-8xl text-white font-semibold leading-tight mb-8"
        >
          Redefine <span className="italic font-normal">Your</span> Style.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-body text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Discover curated pieces that blend timeless elegance with modern minimalist sophistication. Crafted for the discerning individual.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <Link
            href="/women"
            className="w-full md:w-auto px-10 py-5 bg-brand-gold text-brand-dark font-accent text-xs tracking-widest uppercase hover:bg-brand-gold-dark transition-colors duration-300"
          >
            Shop Women
          </Link>
          <Link
            href="/men"
            className="w-full md:w-auto px-10 py-5 bg-white/10 backdrop-blur-md border border-white/30 text-white font-accent text-xs tracking-widest uppercase hover:bg-white hover:text-brand-dark transition-all duration-300"
          >
            Shop Men
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="font-accent text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/4 bg-brand-gold absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

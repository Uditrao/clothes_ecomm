"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Women",
    href: "/women",
    image: "/images/women-cat.png",
    label: "New Season",
  },
  {
    name: "Men",
    href: "/men",
    image: "/images/men-cat.png",
    label: "Heritage Pieces",
  },
  {
    name: "New In",
    href: "/new-in",
    image: "/images/newin-cat.png",
    label: "Limited Drop",
  },
];

const CategoryGrid = () => {
  return (
    <section className="py-24 px-4 md:px-8 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <span className="font-accent text-xs tracking-[0.3em] uppercase text-brand-gold mb-2 block">
            Collections
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-brand-dark">
            Shop By Category
          </h2>
        </div>
        <Link
          href="/new-in"
          className="font-accent text-xs tracking-widest uppercase pb-1 border-b border-brand-dark hover:text-brand-gold hover:border-brand-gold transition-colors duration-300"
        >
          View All Categories
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px] md:h-[700px]">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="group relative h-full overflow-hidden bg-brand-surface"
          >
            <Link href={cat.href} className="block h-full cursor-pointer">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
              
              <div className="absolute inset-x-8 bottom-8 text-white">
                <span className="font-accent text-[10px] tracking-[0.3em] uppercase mb-2 block opacity-80 group-hover:opacity-100 transition-opacity">
                  {cat.label}
                </span>
                <h3 className="font-display text-3xl font-semibold mb-4">
                  {cat.name}
                </h3>
                <span className="inline-flex items-center font-accent text-[10px] tracking-widest uppercase border-b border-white pb-1 group-hover:text-brand-gold group-hover:border-brand-gold transition-all duration-300">
                  Discover <span className="ml-2">→</span>
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;

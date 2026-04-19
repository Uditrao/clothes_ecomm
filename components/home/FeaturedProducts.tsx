"use client";

import React from "react";
import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

const FeaturedProducts = () => {
  // Show first 8 products as featured
  const featured = products.slice(0, 8);

  return (
    <section className="py-24 px-4 md:px-8 max-w-[1440px] mx-auto border-t border-brand-border/30">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <span className="font-accent text-xs tracking-[0.3em] uppercase text-brand-gold mb-2 block">
            Curated selection
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-brand-dark">
            Featured Pieces
          </h2>
        </div>
        <div className="flex gap-4">
          <Link
            href="/new-in"
            className="px-8 py-3 bg-brand-dark text-brand-cream font-accent text-[10px] tracking-widest uppercase hover:bg-brand-gold transition-colors duration-300"
          >
            Shop New Arrivals
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;

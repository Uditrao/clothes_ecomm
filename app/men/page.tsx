import React from "react";
import { products } from "@/data/products";
import ProductGrid from "@/components/product/ProductGrid";
import Image from "next/image";

export default function MenPage() {
  const menProducts = products.filter(
    (p) => p.category === "men" || p.category === "unisex"
  );

  return (
    <div className="pt-32 pb-24">
      {/* Header */}
      <section className="relative h-[40vh] w-full overflow-hidden mb-16 flex items-center justify-center">
        <Image
          src="/images/men-cat.png"
          alt="Men's Collection"
          fill
          className="object-cover opacity-60"
        />
        <div className="relative z-10 text-center px-4">
          <span className="font-accent text-xs tracking-[0.4em] uppercase text-brand-dark mb-4 block">
            The Collection
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-semibold text-brand-dark">
            Men&apos;s Pieces
          </h1>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center mb-10 pb-4 border-b border-brand-border/30">
          <p className="font-accent text-[10px] tracking-widest uppercase opacity-60">
            Showing {menProducts.length} items
          </p>
          <div className="flex gap-8">
            {/* Filter/Sort buttons could go here */}
            <button className="font-accent text-[10px] tracking-widest uppercase hover:text-brand-gold transition-colors">
              Filter
            </button>
            <button className="font-accent text-[10px] tracking-widest uppercase hover:text-brand-gold transition-colors">
              Sort By
            </button>
          </div>
        </div>
        
        <ProductGrid products={menProducts} />
      </section>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { products } from "@/data/products";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Heart, ChevronDown, ChevronUp, Star, Truck, ShieldCheck, Undo2 } from "lucide-react";
import { useParams, notFound } from "next/navigation";

const ProductDetailPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [openAccordion, setOpenAccordion] = useState<string | null>("description");

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const handleAdd = () => {
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });
  };

  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-[1440px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Left: Image Gallery */}
        <div className="lg:w-[60%] flex flex-col md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex flex-row md:flex-col gap-4 order-2 md:order-1">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setMainImage(img)}
                className={cn(
                  "relative w-20 aspect-[3/4] overflow-hidden border transition-all",
                  mainImage === img ? "border-brand-gold" : "border-transparent"
                )}
              >
                <Image src={img} alt={`View ${idx}`} fill className="object-cover" />
              </button>
            ))}
          </div>
          
          {/* Main Image */}
          <div className="flex-grow aspect-[3/4] relative overflow-hidden bg-brand-surface order-1 md:order-2">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            {product.badge && (
              <span className="absolute top-6 left-6 px-3 py-1 bg-brand-dark text-white font-accent text-[10px] tracking-widest uppercase">
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:w-[40%] flex flex-col pt-4">
          <nav className="flex gap-2 font-accent text-[10px] tracking-widest uppercase text-brand-muted mb-6">
            <a href="/">Home</a>
            <span>/</span>
            <a href={`/${product.category}`}>{product.category}</a>
          </nav>

          <h1 className="font-display text-4xl md:text-5xl font-semibold text-brand-dark mb-4">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-8">
            <p className="font-body text-2xl text-brand-dark">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <p className="font-body text-lg text-brand-muted line-through opacity-60">
                {formatPrice(product.originalPrice)}
              </p>
            )}
            <div className="flex items-center ml-auto">
              {[...Array(4)].map((_, i) => (
                <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
              ))}
              <Star size={14} className="text-brand-gold" />
              <span className="ml-2 font-accent text-[10px] tracking-widest opacity-60">(4.8)</span>
            </div>
          </div>

          <p className="font-body text-brand-dark/80 mb-10 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="mb-8">
            <h4 className="font-accent text-[10px] tracking-[0.2em] uppercase text-brand-dark mb-4">
              Select Color
            </h4>
            <div className="flex gap-4">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "w-8 h-8 rounded-full border-2 transition-all p-0.5",
                    selectedColor === color ? "border-brand-gold" : "border-transparent"
                  )}
                >
                  <div className="w-full h-full rounded-full" style={{ backgroundColor: color }} />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-accent text-[10px] tracking-[0.2em] uppercase text-brand-dark">
                Select Size
              </h4>
              <button className="font-accent text-[10px] underline tracking-widest opacity-60">
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "h-12 border font-accent text-xs tracking-widest transition-all",
                    selectedSize === size
                      ? "bg-brand-dark text-white border-brand-dark"
                      : "border-brand-border text-brand-dark hover:border-brand-gold"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4 mb-12">
            <button
              onClick={handleAdd}
              className="w-full h-16 bg-brand-dark text-brand-cream font-accent text-xs tracking-[0.3em] uppercase hover:bg-brand-gold transition-colors duration-500 flex items-center justify-center gap-2"
            >
              Add To Bag
            </button>
            <button className="w-full h-16 border border-brand-border text-brand-dark font-accent text-xs tracking-[0.3em] uppercase hover:border-brand-gold transition-colors duration-500 flex items-center justify-center gap-2">
              <Heart size={16} strokeWidth={1.5} />
              Wishlist
            </button>
          </div>

          {/* Accordions */}
          <div className="border-t border-brand-border/30">
            {[
              { id: "description", title: "Product Story", content: product.description },
              { id: "details", title: "Details & Care", content: product.details.join(", ") },
              { id: "shipping", title: "Shipping & Returns", content: "Free standard shipping over ₹2000. 30-day hassle-free returns." },
            ].map((section) => (
              <div key={section.id} className="border-b border-brand-border/30">
                <button
                  onClick={() => toggleAccordion(section.id)}
                  className="w-full py-6 flex justify-between items-center text-left group"
                >
                  <span className="font-accent text-[11px] tracking-[0.2em] uppercase text-brand-dark group-hover:text-brand-gold transition-colors">
                    {section.title}
                  </span>
                  {openAccordion === section.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordion === section.id && (
                  <div className="pb-6 animate-fade-in">
                    <p className="font-body text-sm text-brand-dark/70 leading-relaxed font-light">
                      {section.content}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Trust Icons */}
          <div className="mt-12 grid grid-cols-3 gap-4 pt-10 border-t border-brand-border/20">
            <div className="flex flex-col items-center text-center gap-2">
              <Truck size={18} strokeWidth={1} className="text-brand-gold" />
              <span className="font-accent text-[9px] tracking-widest uppercase opacity-60">Express Ship</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Undo2 size={18} strokeWidth={1} className="text-brand-gold" />
              <span className="font-accent text-[9px] tracking-widest uppercase opacity-60">Easy Returns</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck size={18} strokeWidth={1} className="text-brand-gold" />
              <span className="font-accent text-[9px] tracking-widest uppercase opacity-60">Secure Pay</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;

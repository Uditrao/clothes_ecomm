"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { formatPrice, cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: product.sizes[0], // Default size for quick add
      color: product.colors[0], // Default color for quick add
      quantity: 1,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col pt-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-surface mb-4">
        <Link href={`/product/${product.slug}`} className="block h-full">
          {/* Main Image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={cn(
              "object-cover transition-opacity duration-700",
              isHovered && product.images[1] ? "opacity-0" : "opacity-100"
            )}
          />
          {/* Hover Image */}
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              fill
              className={cn(
                "object-cover absolute inset-0 transition-opacity duration-700",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            />
          )}
        </Link>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-10">
            <span
              className={cn(
                "px-3 py-1 font-accent text-[9px] tracking-widest uppercase text-white",
                product.badge === "NEW" ? "bg-brand-dark" :
                product.badge === "SALE" ? "bg-red-800" :
                product.badge === "LIMITED" ? "bg-brand-gold" : "bg-zinc-500"
              )}
            >
              {product.badge}
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 hover:bg-white"
        >
          <Heart
            size={16}
            className={cn(
              "transition-colors",
              isWishlisted ? "fill-red-500 text-red-500" : "text-brand-dark"
            )}
            strokeWidth={1.5}
          />
        </button>

        {/* Add to Bag Reveal */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-4 translate-y-full transition-transform duration-500 group-hover:translate-y-0 hidden md:block">
          <button
            className="w-full h-12 bg-brand-dark/90 backdrop-blur-md text-white font-accent text-[10px] tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-brand-gold transition-colors duration-300"
            onClick={handleQuickAdd}
          >
            <ShoppingBag size={14} />
            Quick Add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <h3 className="font-body text-sm text-brand-dark font-medium">
            <Link href={`/product/${product.slug}`} className="hover:text-brand-gold transition-colors">
              {product.name}
            </Link>
          </h3>
          <p className="font-accent text-[11px] uppercase tracking-widest text-brand-muted opacity-60">
            {product.category}
          </p>
        </div>
        
        <div className="flex gap-2 items-center">
          <p className="font-body text-sm text-brand-dark">
            {formatPrice(product.price)}
          </p>
          {product.originalPrice && (
            <p className="font-body text-[11px] text-brand-muted line-through opacity-60">
              {formatPrice(product.originalPrice)}
            </p>
          )}
        </div>

        {/* Sizes (Quick View) */}
        <div className="flex gap-1.5 mt-2 transition-opacity duration-300 opacity-60 group-hover:opacity-100">
          {product.sizes.slice(0, 4).map((size) => (
            <span key={size} className="text-[9px] font-accent tracking-tighter opacity-70">
              {size}
            </span>
          ))}
          {product.sizes.length > 4 && <span className="text-[9px] font-accent opacity-70">+</span>}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

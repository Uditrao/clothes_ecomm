"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { cn } from "@/lib/utils";
import CartDrawer from "../cart/CartDrawer";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const isScrolled = useScrollPosition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { itemCount } = useCart();

  const navLinks = [
    { name: "NEW IN", href: "/new-in" },
    { name: "WOMEN", href: "/women" },
    { name: "MEN", href: "/men" },
    { name: "SALE", href: "/sale" },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-8 left-0 right-0 z-50 transition-all duration-500 transition-colors",
          isScrolled
            ? "bg-brand-cream/95 backdrop-blur-md border-b border-brand-border h-16 top-0"
            : "bg-transparent h-20 top-8"
        )}
      >
        <div className="max-w-[1440px] mx-auto h-full px-4 md:px-8 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 -ml-2 text-brand-dark focus:outline-none focus:ring-1 focus:ring-brand-gold rounded"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={24} aria-hidden="true" />
          </button>

          {/* Left: Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative py-2 overflow-hidden focus:outline-none focus:text-brand-gold"
              >
                <span className="font-accent text-[13px] tracking-widest text-brand-dark transition-colors group-hover:text-brand-gold">
                  {link.name}
                </span>
                <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full group-hover:left-0" aria-hidden="true" />
              </Link>
            ))}
          </div>

          {/* Center: Brand Logo */}
          <Link
            href="/"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 focus:outline-none focus:scale-105 transition-transform"
            aria-label="LUXE Home"
          >
            <h1 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-brand-dark">
              LUXE
            </h1>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-2 md:gap-5">
            <button 
              className="p-2 hover:text-brand-gold transition-colors block md:block focus:outline-none focus:ring-1 focus:ring-brand-gold rounded"
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <Link
              href="/wishlist"
              className="p-2 hover:text-brand-gold transition-colors relative focus:outline-none focus:ring-1 focus:ring-brand-gold rounded"
              aria-label="Wishlist, 0 items"
            >
              <Heart size={20} strokeWidth={1.5} aria-hidden="true" />
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-brand-gold text-white text-[9px] flex items-center justify-center rounded-full" aria-hidden="true">
                0
              </span>
            </Link>
            <button 
              className="p-2 hover:text-brand-gold transition-colors relative focus:outline-none focus:ring-1 focus:ring-brand-gold rounded"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag, ${itemCount} items`}
            >
              <ShoppingBag size={20} strokeWidth={1.5} aria-hidden="true" />
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-brand-dark text-white text-[9px] flex items-center justify-center rounded-full" aria-hidden="true">
                {itemCount}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-brand-cream z-[60] p-10 flex flex-col transition-transform duration-500 ease-out md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-hidden={!isMobileMenuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <button
          className="absolute top-6 right-6 p-2 text-brand-dark focus:outline-none focus:ring-1 focus:ring-brand-gold rounded"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close navigation menu"
        >
          <X size={24} aria-hidden="true" />
        </button>

        <div className="mt-20 flex flex-col gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-accent text-2xl tracking-widest text-brand-dark hover:text-brand-gold transition-colors focus:outline-none focus:text-brand-gold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="mt-auto pt-10 border-t border-brand-border/30">
          <Link 
            href="/about" 
            className="font-accent text-sm tracking-widest block mb-4 hover:text-brand-gold transition-colors focus:outline-none focus:text-brand-gold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            ABOUT US
          </Link>
          <Link 
            href="/contact" 
            className="font-accent text-sm tracking-widest block hover:text-brand-gold transition-colors focus:outline-none focus:text-brand-gold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            CONTACT
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;

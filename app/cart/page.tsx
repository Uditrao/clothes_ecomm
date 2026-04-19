"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice, cn } from "@/lib/utils";
import { Minus, Plus, Trash2, ArrowLeft, ShieldCheck, Truck, CreditCard } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-24 px-4 text-center max-w-xl mx-auto">
        <h1 className="font-display text-4xl font-semibold mb-6">Your bag is empty</h1>
        <p className="font-body text-brand-muted mb-10 opacity-70">
          It looks like you haven&apos;t added anything to your bag yet. Explore our latest collections to find your perfect pieces.
        </p>
        <Link
          href="/new-in"
          className="inline-block px-10 py-4 bg-brand-dark text-white font-accent text-xs tracking-widest uppercase hover:bg-brand-gold transition-colors"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 md:px-8 max-w-[1440px] mx-auto">
      <div className="mb-12">
        <Link href="/" className="inline-flex items-center gap-2 font-accent text-[10px] tracking-widest uppercase text-brand-muted hover:text-brand-dark transition-colors mb-6">
          <ArrowLeft size={14} />
          Back to Shopping
        </Link>
        <h1 className="font-display text-5xl font-semibold">Shopping Bag</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Left: Items Table */}
        <div className="lg:w-[65%]">
          <div className="hidden md:grid grid-cols-4 pb-6 border-b border-brand-border/30 font-accent text-[10px] tracking-widest uppercase text-brand-muted">
            <span className="col-span-2">Product</span>
            <span className="text-center">Quantity</span>
            <span className="text-right">Total</span>
          </div>

          {cart.map((item) => (
            <div key={`${item.id}-${item.size}`} className="grid grid-cols-1 md:grid-cols-4 py-8 border-b border-brand-border/30 gap-6 items-center">
              <div className="col-span-2 flex gap-6">
                <div className="relative w-24 aspect-[3/4] overflow-hidden bg-brand-surface shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="font-body text-base font-medium text-brand-dark mb-1">{item.name}</h3>
                  <p className="font-accent text-[9px] tracking-widest uppercase text-brand-muted mb-2">
                    {item.color} • SIZE {item.size}
                  </p>
                  <p className="font-body text-sm md:hidden mb-4">{formatPrice(item.price)}</p>
                  <button
                    onClick={() => removeFromCart(item.id, item.size)}
                    className="flex items-center gap-2 text-brand-muted hover:text-red-800 transition-colors font-accent text-[9px] tracking-widest uppercase"
                  >
                    <Trash2 size={12} strokeWidth={1.5} />
                    Remove
                  </button>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="flex items-center border border-brand-border bg-white">
                  <button
                    onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                    className="p-3 hover:text-brand-gold transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-10 text-center font-body text-sm font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                    className="p-3 hover:text-brand-gold transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="text-right hidden md:block">
                <p className="font-body text-base text-brand-dark">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            </div>
          ))}
          
          {/* Promo Code */}
          <div className="mt-10 max-w-sm">
            <h4 className="font-accent text-[10px] tracking-widest uppercase text-brand-dark mb-4">Promotional Code</h4>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="ENTER CODE" 
                className="flex-grow h-12 bg-transparent border border-brand-border px-4 font-accent text-[10px] tracking-widest outline-none focus:border-brand-gold transition-colors"
              />
              <button className="px-6 bg-brand-dark text-white font-accent text-[10px] tracking-widest uppercase hover:bg-brand-gold transition-colors">
                Apply
              </button>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:w-[35%]">
          <div className="bg-brand-surface p-10 lg:sticky lg:top-32">
            <h2 className="font-display text-3xl font-semibold mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8 pb-8 border-b border-brand-border/30">
              <div className="flex justify-between font-body text-sm">
                <span className="text-brand-muted opacity-70 font-light">Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between font-body text-sm">
                <span className="text-brand-muted opacity-70 font-light">Estimated Shipping</span>
                <span className="text-green-700">Free</span>
              </div>
              <div className="flex justify-between font-body text-sm">
                <span className="text-brand-muted opacity-70 font-light">Estimated Tax</span>
                <span>₹0.00</span>
              </div>
            </div>

            <div className="flex justify-between font-body text-xl font-medium mb-10">
              <span>Total</span>
              <span className="text-brand-dark">{formatPrice(cartTotal)}</span>
            </div>

            <button className="w-full h-16 bg-brand-dark text-brand-cream font-accent text-xs tracking-[0.2em] uppercase hover:bg-brand-gold transition-colors duration-500 flex items-center justify-center gap-3">
              Proceed to Checkout
            </button>

            {/* Trust Badges */}
            <div className="mt-10 space-y-4">
              <div className="flex items-start gap-4">
                <ShieldCheck size={20} strokeWidth={1} className="text-brand-gold shrink-0" />
                <p className="font-body text-[11px] text-brand-muted leading-relaxed opacity-70">
                  Secure encrypted checkout. Your data is protected by industry-standard systems.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <Truck size={20} strokeWidth={1} className="text-brand-gold shrink-0" />
                <p className="font-body text-[11px] text-brand-muted leading-relaxed opacity-70">
                  Experience complimentary standard delivery on your first order and all orders above ₹2000.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <CreditCard size={20} strokeWidth={1} className="text-brand-gold shrink-0" />
                <p className="font-body text-[11px] text-brand-muted leading-relaxed opacity-70">
                  Multiple payment options available including EMI and local digital wallets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

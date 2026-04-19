"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const { cart, removeFromCart, updateQuantity, cartTotal, itemCount } = useCart();

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-brand-dark/40 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-brand-cream z-[110] shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="p-6 border-b border-brand-border/30 flex justify-between items-center bg-white">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-xl font-semibold text-brand-dark uppercase tracking-tight">
              Your Bag
            </h2>
            <span className="font-accent text-[10px] tracking-widest px-2 py-0.5 bg-brand-gold text-white rounded-full" aria-label={`${itemCount} items in bag`}>
              {itemCount}
            </span>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:rotate-90 transition-transform duration-300 focus:outline-none focus:ring-1 focus:ring-brand-gold rounded"
            aria-label="Close shopping bag"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* List */}
        <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-8">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="mb-6 p-6 rounded-full bg-brand-surface">
                <ShoppingBag size={48} strokeWidth={1} className="text-brand-gold opacity-50" aria-hidden="true" />
              </div>
              <p className="font-body text-brand-muted mb-8">Your shopping bag is currently empty.</p>
              <button
                onClick={onClose}
                className="px-8 py-3 bg-brand-dark text-white font-accent text-xs tracking-widest uppercase hover:bg-brand-gold transition-colors focus:outline-none focus:ring-1 focus:ring-brand-gold"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex gap-4">
                <div className="relative w-24 aspect-[3/4] overflow-hidden bg-brand-surface shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-grow flex flex-col py-1">
                  <div className="flex justify-between mb-1">
                    <h3 className="font-body text-sm font-medium text-brand-dark">{item.name}</h3>
                    <p className="font-body text-sm text-brand-dark" aria-label={`Price: ${formatPrice(item.price)}`}>
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="font-accent text-[9px] tracking-widest uppercase text-brand-muted mb-4">
                    {item.color} • SIZE {item.size}
                  </p>
                  
                  <div className="mt-auto flex justify-between items-center">
                    <div className="flex items-center border border-brand-border">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="p-2 hover:text-brand-gold transition-colors focus:outline-none focus:bg-brand-gold/10"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center font-body text-xs" aria-label={`Current quantity: ${item.quantity}`}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="p-2 hover:text-brand-gold transition-colors focus:outline-none focus:bg-brand-gold/10"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="p-2 text-brand-muted hover:text-red-800 transition-colors focus:outline-none focus:text-red-800"
                      aria-label={`Remove ${item.name} from bag`}
                    >
                      <Trash2 size={14} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-8 border-t border-brand-border/30 bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
            <div className="flex justify-between mb-2">
              <span className="font-accent text-[10px] tracking-widest uppercase text-brand-muted text-left">Subtotal</span>
              <span className="font-body text-lg text-brand-dark">{formatPrice(cartTotal)}</span>
            </div>
            <p className="font-body text-[11px] text-brand-muted mb-8 leading-relaxed opacity-60">
              Shipping and taxes calculated at checkout. Enjoy complimentary delivery over ₹2000.
            </p>
            <Link
              href="/cart"
              onClick={onClose}
              className="w-full h-14 bg-brand-gold text-brand-dark font-accent text-xs tracking-[0.2em] uppercase hover:bg-brand-gold-dark transition-colors flex items-center justify-center mb-3 focus:outline-none focus:ring-1 focus:ring-brand-gold"
            >
              Review Bag
            </Link>
            <button
              className="w-full h-14 bg-brand-dark text-white font-accent text-xs tracking-[0.2em] uppercase hover:bg-brand-gold transition-colors focus:outline-none focus:ring-1 focus:ring-brand-gold"
              onClick={() => {
                onClose();
                toast.success("Proceeding to secure checkout...");
              }}
            >
              Secure Checkout
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
};

export default CartDrawer;

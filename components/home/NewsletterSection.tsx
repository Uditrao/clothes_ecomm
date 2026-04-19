"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for joining our circle.", {
        style: {
          background: "#0F0E0C",
          color: "#FAF9F6",
          fontFamily: "DM Sans, sans-serif",
          fontSize: "13px",
        },
      });
      setEmail("");
    }
  };

  return (
    <section className="bg-brand-surface py-24 px-4 md:px-8 border-y border-brand-border/30 overflow-hidden">
      <div className="max-w-[1440px] mx-auto text-center relative">
        {/* Subtle background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[20vw] opacity-[0.03] pointer-events-none whitespace-nowrap">
          LUXE
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <span className="font-accent text-xs tracking-[0.4em] uppercase text-brand-gold mb-4 block">
            The Inner Circle
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-brand-dark mb-6 max-w-2xl mx-auto leading-tight">
            Elevate Your Experience.
          </h2>
          <p className="font-body text-brand-muted text-base md:text-lg mb-12 max-w-lg mx-auto opacity-80 leading-relaxed font-light">
            Stay informed about limited releases, exclusive events, and the philosophy behind our latest collections.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="YOUR EMAIL ADDRESS"
              required
              className="flex-grow h-14 bg-white border border-brand-border px-6 font-accent text-xs tracking-widest outline-none focus:border-brand-gold transition-colors"
            />
            <button
              type="submit"
              className="h-14 px-10 bg-brand-dark text-white font-accent text-xs tracking-[0.2em] uppercase hover:bg-brand-gold transition-colors duration-300"
            >
              Join Us
            </button>
          </form>
          
          <p className="mt-6 font-accent text-[10px] tracking-widest text-brand-muted opacity-60">
            BY SUBSCRIBING, YOU AGREE TO OUR PRIVACY POLICY.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;

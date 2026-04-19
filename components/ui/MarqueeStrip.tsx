import React from "react";

const MarqueeStrip = () => {
  return (
    <div className="bg-brand-dark py-4 overflow-hidden flex items-center border-y border-brand-border/10">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex shrink-0 items-center">
            <span className="font-display text-2xl px-12 italic text-brand-gold/30">
              Timeless Elegance
            </span>
            <span className="font-display text-2xl px-12 italic text-brand-gold/30">
              Ethical Craftsmanship
            </span>
            <span className="font-display text-2xl px-12 italic text-brand-gold/30">
              Modern Simplicity
            </span>
            <span className="font-display text-2xl px-12 italic text-brand-gold/30">
              Premium Quality
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeStrip;

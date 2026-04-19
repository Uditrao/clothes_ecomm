import React from "react";
import { Truck, RotateCcw, ShieldCheck, Leaf } from "lucide-react";

const badges = [
  {
    icon: Truck,
    title: "Global Shipping",
    desc: "Complimentary delivery over ₹2000",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    desc: "Hassle-free exchange policy",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    desc: "Fully encrypted payment systems",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    desc: "100% ethical fabric sourcing",
  },
];

const TrustBadges = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-brand-cream border-t border-brand-border/20">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {badges.map((badge, index) => (
          <div key={index} className="flex flex-col items-center text-center group">
            <div className="mb-6 p-4 rounded-full bg-brand-surface group-hover:bg-brand-gold transition-colors duration-500">
              <badge.icon size={24} strokeWidth={1} className="group-hover:text-brand-dark transition-colors duration-500" />
            </div>
            <h3 className="font-accent text-xs tracking-widest uppercase mb-2 text-brand-dark">
              {badge.title}
            </h3>
            <p className="font-body text-xs text-brand-muted opacity-80 leading-relaxed">
              {badge.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBadges;

"use client";

import React from "react";

const AnnouncementBar = () => {
  const messages = [
    "FREE SHIPPING OVER ₹2000",
    "NEW COLLECTION SS25",
    "WORLDWIDE DELIVERY",
    "FREE 30-DAY RETURNS",
  ];

  return (
    <div className="h-8 bg-brand-dark text-white overflow-hidden flex items-center border-b border-brand-border/10">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex shrink-0 items-center">
            {messages.map((msg, index) => (
              <span
                key={index}
                className="inline-block px-8 text-[10px] font-accent uppercase tracking-[0.2em] font-light"
              >
                {msg}
                <span className="ml-8 text-brand-gold opacity-50">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;

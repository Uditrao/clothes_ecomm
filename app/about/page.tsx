import React from "react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Editorial Header */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
          alt="Brand Heritage"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-brand-dark/30" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <span className="font-accent text-xs tracking-[0.5em] uppercase text-white/90 mb-8 block">
            Since 2024
          </span>
          <h1 className="font-display text-6xl md:text-8xl text-white font-semibold leading-tight mb-8">
            The Philosophy of <span className="italic font-light">Luxe</span>.
          </h1>
        </div>
      </section>

      {/* Brand Narrative */}
      <section className="py-24 px-4 md:px-8 max-w-4xl mx-auto text-center">
        <h2 className="font-accent text-xs tracking-[0.3em] uppercase text-brand-gold mb-8">
          The Narrative
        </h2>
        <p className="font-display text-3xl md:text-4xl text-brand-dark leading-relaxed mb-12">
          &ldquo;We believe that true luxury is not found in excess, but in the perfect balance of intentional design and uncompromising quality.&rdquo;
        </p>
        <div className="space-y-8 font-body text-base text-brand-muted leading-relaxed opacity-80 font-light text-left">
          <p>
            Luxe was born from a desire to return to the essence of clothing. In a world of fleeting trends, we stand for the enduring. Our collections are a study in minimalism—each piece meticulously crafted to serve as a cornerstone of the modern wardrobe.
          </p>
          <p>
            Every garment we produce is the result of a deliberate process. From the selection of exceptionally fine fibers to the hand-finished details by our master artisans, we ensure that every piece carrying the Luxe label is built to last a lifetime.
          </p>
        </div>
      </section>

      {/* Split Layout: Craftsmanship */}
      <section className="flex flex-col md:flex-row bg-brand-surface h-[700px]">
        <div className="md:w-1/2 relative h-1/2 md:h-full">
          <Image
            src="https://images.unsplash.com/photo-1544441893-675973e31d85?q=80&w=1200&auto=format&fit=crop"
            alt="Master Artistry"
            fill
            className="object-cover"
          />
        </div>
        <div className="md:w-1/2 flex flex-col justify-center px-12 md:px-24">
          <span className="font-accent text-xs tracking-[0.3em] uppercase text-brand-gold mb-6">
            The Process
          </span>
          <h2 className="font-display text-4xl font-semibold text-brand-dark mb-8">
            Masterful Craftsmanship.
          </h2>
          <p className="font-body text-brand-muted leading-relaxed opacity-80 font-light mb-8">
            We partner exclusively with heritage mills and family-owned workshops that share our commitment to ethical production. By maintaining small-batch production, we eliminate waste and ensure that every stitch meets our rigorous standards.
          </p>
          <ul className="space-y-4">
            {["GOTS Certified Organic Cotton", "Grade-A Mongolian Cashmere", "Pure European Linen", "Ethically Sourced Silk"].map((pill) => (
              <li key={pill} className="flex items-center gap-4 font-accent text-[10px] tracking-widest uppercase">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                {pill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 px-4 md:px-8 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="text-center">
            <h3 className="font-display text-2xl font-semibold mb-4">Timelessness</h3>
            <p className="font-body text-sm text-brand-muted opacity-70 leading-relaxed font-light">
              We design for longevity, creating pieces that transcend seasons and trends.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-display text-2xl font-semibold mb-4">Integrity</h3>
            <p className="font-body text-sm text-brand-muted opacity-70 leading-relaxed font-light">
              Transparency in our supply chain is not an option; it is our foundation.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-display text-2xl font-semibold mb-4">Essentialism</h3>
            <p className="font-body text-sm text-brand-muted opacity-70 leading-relaxed font-light">
              We strip away the unnecessary to reveal the inherent beauty of fine materials.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

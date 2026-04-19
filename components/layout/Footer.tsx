import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  const shopLinks = [
    { name: "New In", href: "/new-in" },
    { name: "Women", href: "/women" },
    { name: "Men", href: "/men" },
    { name: "Accessories", href: "/accessories" },
    { name: "Sale", href: "/sale" },
  ];

  const companyLinks = [
    { name: "About", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
    { name: "Sustainability", href: "/sustainability" },
    { name: "Contact", href: "/contact" },
  ];

  const helpLinks = [
    { name: "FAQ", href: "/faq" },
    { name: "Shipping", href: "/shipping" },
    { name: "Returns", href: "/returns" },
    { name: "Size Guide", href: "/size-guide" },
    { name: "Track Order", href: "/track-order" },
  ];

  return (
    <footer className="bg-brand-dark text-brand-cream pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand & Social */}
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-4xl font-semibold tracking-tight">LUXE</h2>
            <p className="font-body text-brand-muted text-sm leading-relaxed max-w-xs">
              Exceptional quality and timeless design for the modern individual. Redefining luxury through ethical craftsmanship.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 border border-brand-cream/10 rounded-full hover:border-brand-gold transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </Link>
              <Link href="#" className="p-2 border border-brand-cream/10 rounded-full hover:border-brand-gold transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </Link>
              <Link href="#" className="p-2 border border-brand-cream/10 rounded-full hover:border-brand-gold transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </Link>
            </div>
          </div>

          {/* Shop Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-accent text-xs tracking-[0.3em] uppercase opacity-50">Shop</h3>
            <ul className="flex flex-col gap-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="font-body text-sm hover:text-brand-gold transition-colors inline-flex items-center group">
                    {link.name}
                    <ArrowUpRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-accent text-xs tracking-[0.3em] uppercase opacity-50">Company</h3>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="font-body text-sm hover:text-brand-gold transition-colors inline-flex items-center group">
                    {link.name}
                    <ArrowUpRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-accent text-xs tracking-[0.3em] uppercase opacity-50">Support</h3>
            <ul className="flex flex-col gap-3">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="font-body text-sm hover:text-brand-gold transition-colors inline-flex items-center group">
                    {link.name}
                    <ArrowUpRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-brand-cream/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-accent tracking-widest uppercase opacity-40">
          <p>© {new Date().getFullYear()} LUXE — ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
            <Link href="/terms" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
            <Link href="/cookies" className="hover:opacity-100 transition-opacity">Cookie settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

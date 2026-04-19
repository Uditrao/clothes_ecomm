import HeroSection from "@/components/home/HeroSection";
import MarqueeStrip from "@/components/ui/MarqueeStrip";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TrustBadges from "@/components/home/TrustBadges";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <MarqueeStrip />
      <CategoryGrid />
      <FeaturedProducts />
      <TrustBadges />
      <NewsletterSection />
    </div>
  );
}

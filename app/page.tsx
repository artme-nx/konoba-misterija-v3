import { SiteNav } from "@/components/site-nav";
import { HeroSection } from "@/components/hero-section";
import { StorySection } from "@/components/story-section";
import { MenuSection } from "@/components/menu-section";
import { AmbianceSection } from "@/components/ambiance-section";
import { ReviewsSection } from "@/components/reviews-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="w-full">
        <HeroSection />
        <StorySection />
        <MenuSection />
        <AmbianceSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

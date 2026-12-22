import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { YearEndPromoSection } from "@/components/year-end-promo-section"
import { McmvQualifier } from "@/components/mcmv-qualifier"
import { PropertiesSection } from "@/components/properties-section"
import { RegionsSection } from "@/components/regions-section"
import { BenefitsSection } from "@/components/benefits-section"
import { AboutSection } from "@/components/about-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { StickyFunnelCta } from "@/components/sticky-funnel-cta"

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Navbar />
      <HeroSection />
      <YearEndPromoSection />
      <McmvQualifier />
      <PropertiesSection />
      <RegionsSection />
      <BenefitsSection />
      <AboutSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
      <StickyFunnelCta />
    </main>
  )
}

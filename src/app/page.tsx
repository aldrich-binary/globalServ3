import AnimatedContent from "@/components/AnimatedContent";
import CallToAction from "@/components/CallToAction";
import ContentSection from "@/components/ContentSection";
import FAQsTwo from "@/components/Faqs";
import FeaturesSection from "@/components/FeaturesSection";
import FooterSection from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import Services from "@/components/Services";

export default function Home() {
  return (
    <section className="bg-muted/50">
      <Navbar />
      <HeroSection />

      <AnimatedContent
        distance={100}
        direction="vertical"
        reverse
        duration={0.9}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
        delay={0.3}
      >
        <FeaturesSection />
      </AnimatedContent>

      <AnimatedContent
        distance={100}
        direction="vertical"
        reverse
        duration={0.9}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
        delay={0.7}
      >
        <ContentSection />
      </AnimatedContent>

      <AnimatedContent
        distance={100}
        direction="vertical"
        reverse
        duration={0.9}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
        delay={0.3}
      >
        <Services />
      </AnimatedContent>
      {/* <Testimonials /> */}

      <AnimatedContent
        distance={100}
        direction="vertical"
        reverse
        duration={0.9}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
        delay={0.3}
      >
        <FAQsTwo />
      </AnimatedContent>

      <AnimatedContent
        distance={100}
        direction="vertical"
        reverse
        duration={0.9}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
        delay={0.3}
      >
        <CallToAction />
      </AnimatedContent>

      <FooterSection />
    </section>
  );
}

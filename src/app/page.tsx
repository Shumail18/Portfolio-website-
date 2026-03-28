import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import LiveWorkShowcase from '@/components/sections/LiveWorkShowcase';
import AdsResults from '@/components/sections/AdsResults';
import Expertise from '@/components/sections/Expertise';
import CaseStudies from '@/components/sections/CaseStudies';
import WhyChooseMe from '@/components/sections/WhyChooseMe';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary/20">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <LiveWorkShowcase />
      <AdsResults />
      <Expertise />
      <CaseStudies />
      <WhyChooseMe />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}

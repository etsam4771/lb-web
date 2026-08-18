import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { HowItWorks } from "@/components/HowItWorks";
import { TwoSided } from "@/components/TwoSided";
import { Categories } from "@/components/Categories";
import { LocalDiscovery } from "@/components/LocalDiscovery";
import { JobMarketplace } from "@/components/JobMarketplace";
import { WorkerProfile } from "@/components/WorkerProfile";
import { WhyLocalBhaiya } from "@/components/WhyLocalBhaiya";
import { TrustSafety } from "@/components/TrustSafety";
import { AppPromo } from "@/components/AppPromo";
import { Testimonials } from "@/components/Testimonials";
import { Stats } from "@/components/Stats";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <TwoSided />
        <Categories />
        <LocalDiscovery />
        <JobMarketplace />
        <WorkerProfile />
        <WhyLocalBhaiya />
        <TrustSafety />
        <AppPromo />
        <Testimonials />
        <Stats />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
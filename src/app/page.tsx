import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import HowItWorks from "@/components/HowItWorks";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import OfferClarity from "@/components/OfferClarity";
import Pricing from "@/components/Pricing";
import Reviews from "@/components/Reviews";
import BookingForm from "@/components/BookingForm";
import FAQ from "@/components/FAQ";
import ServiceArea from "@/components/ServiceArea";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";

export default function Home() {
  return (
    <>
      <Header />
      <MobileStickyCTA />
      <main>
        <Hero />
        <TrustBar />
        <HowItWorks />
        <BeforeAfterGallery />
        <OfferClarity />
        <Pricing />
        <Reviews />
        <BookingForm />
        <FAQ />
        <ServiceArea />
      </main>
      <Footer />
      {/* Spacer for mobile sticky CTA */}
      <div className="h-24 md:hidden" style={{ backgroundColor: "#0A0A0B" }} />
    </>
  );
}

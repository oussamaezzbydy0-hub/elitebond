import { LangProvider } from "@/lib/LanguageContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import AboutUs from "@/components/AboutUs";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LangProvider>
      <main>
        <Navbar />
        <Hero />
        <HowItWorks />
        <Process />
        <Portfolio />
        <Testimonials />
        <AboutUs />
        <QuoteForm />
        <Footer />
      </main>
    </LangProvider>
  );
}
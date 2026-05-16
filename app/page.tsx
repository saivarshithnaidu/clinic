import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Appointment from "@/components/Appointment";
import AIAssistant from "@/components/AIAssistant";
import Doctors from "@/components/Doctors";
import Partners from "@/components/Partners";
import Dashboard from "@/components/Dashboard";
import Testimonials from "@/components/Testimonials";
import MobileApp from "@/components/MobileApp";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Appointment />
        <AIAssistant />
        <Doctors />
        <Partners />
        <Dashboard />
        <Testimonials />
        <MobileApp />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

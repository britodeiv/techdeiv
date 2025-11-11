import React from "react";
import Hero from "./components/Hero";
import Services from "./components/Services";
import AutomationProcess from "./components/AutomationProcess";
import Results from "./components/Results";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-darkBg text-textPrimary font-sans min-h-screen flex flex-col">
      <Hero />
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 sm:px-10 md:px-16 lg:px-20">
        <Services />
        <AutomationProcess />
        <Results />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

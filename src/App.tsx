import React from 'react';
import { SparklesCursor } from './components/SparklesCursor';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { SignatureSweets } from './components/SignatureSweets';
import { ExperienceSection } from './components/ExperienceSection';
import { GiftingSection } from './components/GiftingSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { MobileStickyCTA } from './components/MobileStickyCTA';
export function App() {
  return (
    <div className="min-h-screen bg-cream font-sans selection:bg-rose-gold selection:text-white">
      <SparklesCursor />
      <Navigation />

      <main>
        <Hero />
        <SignatureSweets />
        <ExperienceSection />
        <GiftingSection />
        <Testimonials />
      </main>

      <Footer />
      <MobileStickyCTA />
    </div>);

}
'use client';

import { useState, useEffect } from 'react';
import Loading from '@/components/Loading';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import WhyHireMe from '@/components/WhyHireMe';
import HaveAnIdea from '@/components/HaveAnIdea';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackgroundAnimation from '@/components/BackgroundAnimation';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if page is already loaded
    if (document.readyState === 'complete') {
      setIsLoading(false);
    } else {
      window.addEventListener('load', () => setIsLoading(false));
      return () => window.removeEventListener('load', () => setIsLoading(false));
    }
  }, []);

  return (
    <>
      {isLoading && <Loading />}
      <BackgroundAnimation />
      <main className="min-h-screen relative">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <WhyHireMe />
        <HaveAnIdea />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

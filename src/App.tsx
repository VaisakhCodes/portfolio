import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Projects } from '@/sections/Projects';
import { Contact } from '@/sections/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary font-sans antialiased relative overflow-hidden">
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div
          key="content"
          className="flex flex-col min-h-screen w-full"
        >
          {/* Premium Background Atmosphere */}
          <div className="fixed inset-0 z-[-1] pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface/20 via-background to-background" />
      <a 
        href="#main-content" 
        className="fixed top-0 left-0 -translate-y-full focus:translate-y-0 z-50 bg-primary text-text-primary p-4 transition-transform focus:outline-none focus:ring-2 focus:ring-primary-hover focus:ring-offset-2"
      >
        Skip to main content
      </a>
      
      <Navbar />
      
      <main id="main-content" className="flex-grow pt-24 pb-16 flex flex-col">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;

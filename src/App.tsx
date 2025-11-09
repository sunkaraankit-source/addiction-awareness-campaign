import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { StatisticsSection } from './components/StatisticsSection';
import { PhysicalAddictions } from './components/PhysicalAddictions';
import { DigitalAddictions } from './components/DigitalAddictions';
import { ImpactSection } from './components/ImpactSection';
import { SolutionsSection } from './components/SolutionsSection';
import { ResourcesSection } from './components/ResourcesSection';
import { Footer } from './components/Footer';
import { PledgeCounter } from './components/PledgeCounter';
import { Toaster } from './components/ui/sonner';


export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    
    // Smooth scroll to top when navigating
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
      
      <main className="pt-16">
        {activeSection === 'home' && <Hero onNavigate={handleNavigate} />}
        {activeSection === 'statistics' && <StatisticsSection />}
        {activeSection === 'physical' && <PhysicalAddictions />}
        {activeSection === 'digital' && <DigitalAddictions />}
        {activeSection === 'impact' && <ImpactSection />}
        {activeSection === 'solutions' && <SolutionsSection />}
        {activeSection === 'resources' && <ResourcesSection />}
      </main>

      <Footer />
      
      {/* Floating Pledge Counter */}
      <PledgeCounter />
      
      {/* Toast Notifications */}
      <Toaster position="top-center" theme="dark" richColors />
    </div>
  );
}

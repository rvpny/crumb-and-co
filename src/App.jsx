import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OvenSchedule from './components/OvenSchedule';
import PastryBoxSection from './components/PastryBoxSection';
import FaqView from './components/FaqView';
import Footer from './components/Footer';

export default function App() {
  const [activeView, setActiveView] = useState('hero');

  return (
    <div className="min-h-dvh w-full bg-[#FFF9F0] text-[#3B281E] flex flex-col overflow-x-clip">
      <Navbar activeView={activeView} onSelectView={setActiveView} />
      <main className="flex-1 flex items-center justify-center py-4 sm:py-6">
        {activeView === 'hero' && <Hero onNavigate={setActiveView} />}
        {activeView === 'oven' && <OvenSchedule />}
        {activeView === 'box' && <PastryBoxSection />}
        {activeView === 'faq' && <FaqView onNavigate={setActiveView} />}
        {activeView === 'store' && <Footer onNavigate={setActiveView} />}
      </main>
      <footer className="shrink-0 py-3.5 px-6 text-center text-[11px] text-[#3B281E]/55">
        © 2026 Crumb &amp; Co. Bakery. All rights reserved.
      </footer>
    </div>
  );
}

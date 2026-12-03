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
    <div className="h-dvh w-full bg-[#FFF9F0] text-[#3B281E] flex flex-col overflow-hidden">
      <Navbar activeView={activeView} onSelectView={setActiveView} />
      <main className="flex-1 min-h-0 overflow-hidden flex items-center justify-center">
        {activeView === 'hero' && <Hero onNavigate={setActiveView} />}
        {activeView === 'oven' && <OvenSchedule />}
        {activeView === 'box' && <PastryBoxSection />}
        {activeView === 'faq' && <FaqView onNavigate={setActiveView} />}
        {activeView === 'store' && <Footer onNavigate={setActiveView} />}
      </main>
    </div>
  );
}

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [selectedInquiryType, setSelectedInquiryType] = useState<string>('Film Production');

  const handleJumpToInquiry = (inquiryType: string) => {
    setSelectedInquiryType(inquiryType);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-white">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Services onSelectService={handleJumpToInquiry} />
          <Portfolio onCommissionSimilar={handleJumpToInquiry} />
          <Process />
          <Team />
          <Contact preselectedProjectType={selectedInquiryType} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;

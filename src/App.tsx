import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceType, Page } from './types';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { About } from './components/About';
import { Services } from './components/Services';
import { HomeServices } from './components/HomeServices';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { WorkSection } from './components/WorkSection';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { BrandsSection } from './components/BrandsSection';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [activeServiceType, setActiveServiceType] = useState<ServiceType | null>(null);

  const navigateTo = (page: Page, serviceType?: ServiceType) => {
    if (serviceType) {
      setActiveServiceType(serviceType);
      setCurrentPage('service-detail');
    } else {
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onNavigate={navigateTo} />
            <StatsSection />
            <WhyChooseUs />
            <HomeServices 
              onExplore={(type) => navigateTo('service-detail', type)} 
              onSeeAll={() => navigateTo('services')}
              onContact={() => navigateTo('contact')} 
            />
          </>
        );
      case 'about':
        return <About onNavigate={navigateTo} />;
      case 'services':
        return <Services onExplore={(type) => navigateTo('service-detail', type)} onContact={() => navigateTo('contact')} />;
      case 'work':
        return <WorkSection onContact={() => navigateTo('contact')} />;
      case 'reviews':
        return <Reviews onContact={() => navigateTo('contact')} />;
      case 'contact':
        return <Contact />;
      case 'service-detail':
        return activeServiceType ? (
          <ServiceDetailPage 
            type={activeServiceType} 
            onBack={() => setCurrentPage('services')} 
          />
        ) : <Services onExplore={(type) => navigateTo('service-detail', type)} onContact={() => navigateTo('contact')} />;
      default:
        return <Hero onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="bg-black min-h-screen text-white font-inter selection:bg-violet-600 selection:text-white flex flex-col">
      <Navbar onNavigate={navigateTo} activePage={currentPage} />

      <main className="flex-grow pt-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer 
        onNavigate={navigateTo} 
        onExplore={(type) => navigateTo('service-detail', type)}
      />
    </div>
  );
}

import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { Stats } from './components/home/Stats';
import { HomeServices } from './components/home/HomeServices';
import { HomeFeaturedProjects } from './components/home/HomeFeaturedProjects';
import { Testimonials } from './components/home/Testimonials';
import { SocialProof } from './components/home/SocialProof';
import { CTA } from './components/common/CTA';
import { ServicesPage } from './components/services/ServicesPage';
import { PortfolioPage } from './components/portfolio/PortfolioPage';
import { AboutPage } from './components/about/AboutPage';
import { ContactPage } from './components/contact/ContactPage';
import type { Page } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  
  const renderPage = () => {
    switch (activePage) {
      case 'services':
        return <ServicesPage setPage={setActivePage} />;
      case 'portfolio':
        return <PortfolioPage setPage={setActivePage} />;
      case 'about':
        return <AboutPage setPage={setActivePage} />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <>
            <Hero setPage={setActivePage} />
            <Stats />
            <HomeServices setPage={setActivePage} />
            <HomeFeaturedProjects setPage={setActivePage} />
            <Testimonials />
            <SocialProof />
            <CTA setPage={setActivePage} />
          </>
        );
    }
  };
  
  return (
    <div className="min-h-screen selection:bg-orange selection:text-navy">
      <Navbar activePage={activePage} setPage={setActivePage} />
      <main>{renderPage()}</main>
      <Footer setPage={setActivePage} />
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedServiceId, setSelectedServiceId] = useState('strategy');
  const [contactService, setContactService] = useState('');

  // Sync with URL hash (#/home, #/about, #/services, #/service-detail/strategy, #/contact)
  useEffect(() => {
    const applyHash = () => {
      const raw = window.location.hash.replace(/^#\/?/, '');
      if (!raw || raw === 'home') {
        setCurrentPage('home');
        return;
      }
      if (raw === 'about') {
        setCurrentPage('about');
        return;
      }
      if (raw === 'services') {
        setCurrentPage('services');
        return;
      }
      if (raw.startsWith('service-detail')) {
        const [, srvId] = raw.split('/');
        if (srvId) setSelectedServiceId(srvId);
        setCurrentPage('service-detail');
        return;
      }
      if (raw === 'contact') {
        setCurrentPage('contact');
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const navigate = (page, payload = '') => {
    if (page === 'service-detail') {
      const srv = payload || selectedServiceId || 'strategy';
      setSelectedServiceId(srv);
      setCurrentPage('service-detail');
      window.location.hash = `#/service-detail/${srv}`;
    } else if (page === 'contact') {
      if (payload) setContactService(payload);
      setCurrentPage('contact');
      window.location.hash = '#/contact';
    } else {
      setCurrentPage(page);
      window.location.hash = `#/${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#122238]">
      <Navbar currentPage={currentPage} navigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage navigate={navigate} />}
        {currentPage === 'about' && <AboutPage navigate={navigate} />}
        {currentPage === 'services' && <ServicesPage navigate={navigate} />}
        {currentPage === 'service-detail' && (
          <ServiceDetailPage
            serviceId={selectedServiceId}
            navigate={navigate}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage preselectedService={contactService} />
        )}
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { QuoteCalculator } from './components/QuoteCalculator';
import { HowItWorks } from './components/HowItWorks';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ClientsMarquee } from './components/ClientsMarquee';
import { TestimonialsAndBlog } from './components/TestimonialsAndBlog';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  BlogModal,
  BookingModal,
  ClientsModal,
  ServiceDetailModal,
  WhatsAppWidget,
} from './components/Modals';
import type { BlogArticle, ServiceItem } from './data/gracetechData';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string | undefined>(undefined);
  const [bookingNote, setBookingNote] = useState<string | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [clientsModalOpen, setClientsModalOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  const openBooking = (serviceName?: string, note?: string) => {
    setBookingService(serviceName);
    setBookingNote(note);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050B18] text-slate-900 selection:bg-yellow-400 selection:text-[#050B18]">
      <Navbar onOpenBooking={(svc) => openBooking(svc)} />

      <main>
        <Hero onOpenBooking={(svc) => openBooking(svc)} />
        <AboutSection onOpenBooking={(svc) => openBooking(svc)} />
        <ServicesSection
          onSelectService={setSelectedService}
          onBookService={(svcName) => openBooking(svcName)}
        />
        <QuoteCalculator onBookEstimate={(svcName, note) => openBooking(svcName, note)} />
        <HowItWorks onOpenBooking={() => openBooking()} />
        <WhyChooseUs />
        <ClientsMarquee onOpenAllClients={() => setClientsModalOpen(true)} />
        <TestimonialsAndBlog onSelectArticle={setSelectedArticle} />
        <ContactSection />
      </main>

      <Footer
        onSelectService={setSelectedService}
        onOpenBooking={(svc) => openBooking(svc)}
      />

      {/* Interactive Modals & Floating Chat */}
      <BookingModal
        open={bookingOpen}
        initialService={bookingService}
        initialNote={bookingNote}
        onClose={() => setBookingOpen(false)}
      />
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(svcName) => openBooking(svcName)}
      />
      <ClientsModal
        open={clientsModalOpen}
        onClose={() => setClientsModalOpen(false)}
      />
      <BlogModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenBooking={(svc) => openBooking(svc)}
      />
      <WhatsAppWidget />
    </div>
  );
}

export default App;

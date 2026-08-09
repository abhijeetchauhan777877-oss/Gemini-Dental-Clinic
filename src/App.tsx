import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { CLINIC_INFO } from './data/clinicData';
import SEOHead from './components/SEOHead';
import Header from './components/Header';
import Hero from './components/Hero';
import QuickContactBar from './components/QuickContactBar';
import ServicesSection from './components/ServicesSection';
import TreatmentFinder from './components/TreatmentFinder';
import DoctorProfile from './components/DoctorProfile';
import ReviewsSection from './components/ReviewsSection';
import LocationSection from './components/LocationSection';
import FAQSection from './components/FAQSection';
import AppointmentModal from './components/AppointmentModal';
import Footer from './components/Footer';

export default function App() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleOpenAppointment = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsAppointmentOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-sky-100 selection:text-sky-900 relative">
      <SEOHead />

      {/* Sticky Header */}
      <Header onOpenAppointment={() => handleOpenAppointment()} />

      {/* Hero Section */}
      <main>
        <Hero onOpenAppointment={() => handleOpenAppointment()} />

        {/* Quick Contact & Directions Bar */}
        <QuickContactBar onOpenAppointment={() => handleOpenAppointment()} />

        {/* Services & Treatments */}
        <ServicesSection 
          onSelectServiceForAppointment={(serviceId) => handleOpenAppointment(serviceId)} 
        />

        {/* Interactive Symptom Treatment Guide */}
        <TreatmentFinder 
          onSelectServiceForAppointment={(serviceId) => handleOpenAppointment(serviceId)} 
        />

        {/* Doctor & Clinic Profile */}
        <DoctorProfile onOpenAppointment={() => handleOpenAppointment()} />

        {/* Verified Patient Reviews */}
        <ReviewsSection />

        {/* Address & Google Maps Location */}
        <LocationSection />

        {/* FAQs */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer onOpenAppointment={() => handleOpenAppointment()} />

      {/* Floating WhatsApp Quick Chat Button */}
      <a
        href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Gemini%20Dental%20Clinic,%20I%20would%20like%20to%20chat%20about%20a%20dental%20appointment.`}
        target="_blank"
        rel="noopener noreferrer"
        id="btn-floating-whatsapp"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-sky-600/30 border border-sky-400/40 transition-all hover:scale-105 active:scale-95"
      >
        <MessageSquare className="w-5 h-5 fill-white text-white" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>

      {/* Appointment Consultation Modal */}
      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        preselectedServiceId={selectedServiceId}
      />
    </div>
  );
}

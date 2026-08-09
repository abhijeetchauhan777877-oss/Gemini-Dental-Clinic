import { useState } from 'react';
import { Phone, MapPin, Star, Menu, X, Calendar, MessageSquare } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  onOpenAppointment: () => void;
}

export default function Header({ onOpenAppointment }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-100">
      {/* Top Banner Bar */}
      <div className="bg-slate-950 text-slate-200 text-xs py-2 px-4 border-b border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a 
              href={`tel:${CLINIC_INFO.phone}`} 
              id="topbar-phone-link"
              className="flex items-center gap-1.5 hover:text-sky-300 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              <span>{CLINIC_INFO.phoneFormatted}</span>
            </a>
            <span className="hidden sm:inline text-slate-800">•</span>
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="truncate max-w-xs sm:max-w-md">{CLINIC_INFO.address.line1}, Bijnor</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a 
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="topbar-google-rating"
              className="flex items-center gap-1 bg-slate-900 hover:bg-slate-800 px-2.5 py-0.5 rounded-full text-amber-300 font-semibold text-xs border border-slate-800 transition-colors"
            >
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{CLINIC_INFO.rating}</span>
              <span className="text-slate-400 font-normal">({CLINIC_INFO.reviewCount}+ Google Reviews)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group focus:outline-hidden" id="header-brand-logo">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-600 to-blue-800 flex items-center justify-center text-white shadow-md shadow-sky-600/20 group-hover:scale-105 transition-transform">
            <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
              <path d="M12,2A3,3 0 0,0 9,5C9,6.08 9.58,7.03 10.44,7.56C10.16,9.1 9.38,12.23 7.82,14.38C6.34,16.42 4.46,17.47 3,17.47C2.45,17.47 2,17.92 2,18.47C2,19.02 2.45,19.47 3,19.47C5.07,19.47 7.42,18.18 9.24,15.68C10.15,14.42 10.83,12.8 11.29,11.23C11.53,11.28 11.76,11.3 12,11.3C12.24,11.3 12.47,11.28 12.71,11.23C13.17,12.8 13.85,14.42 14.76,15.68C16.58,18.18 18.93,19.47 21,19.47C21.55,19.47 22,19.02 22,18.47C22,17.92 21.55,17.47 21,17.47C19.54,17.47 17.66,16.42 16.18,14.38C14.62,12.23 13.84,9.1 13.56,7.56C14.42,7.03 15,6.08 15,5A3,3 0 0,0 12,2M12,4A1,1 0 0,1 13,5A1,1 0 0,1 12,6A1,1 0 0,1 11,5A1,1 0 0,1 12,4Z" />
            </svg>
          </div>
          <div>
            <div className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight group-hover:text-sky-700 transition-colors">
              GEMINI DENTAL
            </div>
            <div className="text-xs font-bold text-sky-700 uppercase tracking-wider">
              Implants & Laser Clinic
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
          <a href="#about" className="hover:text-sky-700 transition-colors" id="nav-about">About</a>
          <a href="#services" className="hover:text-sky-700 transition-colors" id="nav-services">Services</a>
          <a href="#doctor" className="hover:text-sky-700 transition-colors" id="nav-doctor">Dr. Rastogi</a>
          <a href="#finder" className="hover:text-sky-700 transition-colors" id="nav-finder">Symptom Guide</a>
          <a href="#reviews" className="hover:text-sky-700 transition-colors" id="nav-reviews">Reviews</a>
          <a href="#location" className="hover:text-sky-700 transition-colors" id="nav-location">Location</a>
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Gemini%20Dental%20Clinic,%20I%20would%20like%20to%20inquire%20about%20a%20dental%20appointment.`}
            target="_blank"
            rel="noopener noreferrer"
            id="btn-header-whatsapp"
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-sky-200 text-sky-800 bg-sky-50 hover:bg-sky-100 font-semibold text-xs transition-colors"
          >
            <MessageSquare className="w-4 h-4 fill-sky-600 text-sky-600" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={onOpenAppointment}
            id="btn-header-appointment"
            className="flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-semibold text-xs shadow-md shadow-sky-700/20 active:scale-98 transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Consultation</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          id="btn-mobile-menu-toggle"
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-4 shadow-lg animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-3 font-semibold text-slate-800 text-sm">
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-1.5 border-b border-slate-100 hover:text-sky-700"
            >
              About Clinic
            </a>
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-1.5 border-b border-slate-100 hover:text-sky-700"
            >
              Treatments & Services
            </a>
            <a 
              href="#doctor" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-1.5 border-b border-slate-100 hover:text-sky-700"
            >
              Dr. Hemant Rastogi (19+ yrs)
            </a>
            <a 
              href="#finder" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-1.5 border-b border-slate-100 hover:text-sky-700"
            >
              Symptom Treatment Guide
            </a>
            <a 
              href="#reviews" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-1.5 border-b border-slate-100 hover:text-sky-700"
            >
              Google Reviews (4.8 ★)
            </a>
            <a 
              href="#location" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-1.5 hover:text-sky-700"
            >
              Address & Map Directions
            </a>
          </nav>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppointment();
              }}
              id="btn-mobile-book"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-sky-700 text-white font-semibold text-sm shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                id="btn-mobile-call"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 text-slate-800 bg-slate-50 font-semibold text-xs"
              >
                <Phone className="w-3.5 h-3.5 text-sky-700" />
                <span>Call Now</span>
              </a>
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                id="btn-mobile-whatsapp"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-sky-200 text-sky-800 bg-sky-50 font-semibold text-xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-sky-700" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

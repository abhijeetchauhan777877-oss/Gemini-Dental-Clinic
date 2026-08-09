import { Phone, MessageSquare, MapPin, Calendar, Clock, Award } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface QuickContactBarProps {
  onOpenAppointment: () => void;
}

export default function QuickContactBar({ onOpenAppointment }: QuickContactBarProps) {
  return (
    <section className="bg-slate-50 border-y border-slate-200/80 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          {/* Item 1: Call Directly */}
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            id="quick-bar-call"
            className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/90 hover:border-sky-500 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 group-hover:bg-sky-700 group-hover:text-white transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-slate-500 font-medium">Direct Clinic Line</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors truncate">
                {CLINIC_INFO.phoneFormatted}
              </div>
            </div>
          </a>

          {/* Item 2: WhatsApp Chat */}
          <a
            href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Gemini%20Dental%20Clinic,%20I%20have%20an%20inquiry.`}
            target="_blank"
            rel="noopener noreferrer"
            id="quick-bar-whatsapp"
            className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/90 hover:border-sky-500 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 group-hover:bg-sky-700 group-hover:text-white transition-colors">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-slate-500 font-medium">WhatsApp Assistance</div>
              <div className="text-xs sm:text-sm font-bold text-sky-800 group-hover:text-sky-700 transition-colors truncate">
                Chat on WhatsApp
              </div>
            </div>
          </a>

          {/* Item 3: Google Maps Location */}
          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="quick-bar-maps"
            className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/90 hover:border-blue-600 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 group-hover:bg-blue-700 group-hover:text-white transition-colors">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-slate-500 font-medium">Kiratpur Rd, Bijnor</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                Get Directions
              </div>
            </div>
          </a>

          {/* Item 4: Book Consultation */}
          <button
            onClick={onOpenAppointment}
            id="quick-bar-book"
            className="flex items-center gap-3 bg-sky-700 text-white p-3.5 rounded-xl border border-sky-800 hover:bg-sky-800 hover:shadow-md transition-all text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-sky-200 font-medium">Appointments</div>
              <div className="text-xs sm:text-sm font-bold text-white truncate">
                Request Slot
              </div>
            </div>
          </button>

        </div>
      </div>
    </section>
  );
}

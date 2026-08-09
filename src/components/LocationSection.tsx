import { MapPin, Phone, MessageSquare, Clock, Navigation, ExternalLink, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function LocationSection() {
  return (
    <section id="location" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-sky-700" />
            Clinic Location & Reach
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Visit Gemini Dental Implants & Laser Clinic
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Conveniently located on Kiratpur Road / Najibabad Road, National Highway 119, near S D Puram and Vardhman College in Bijnor.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact & Address Details Card */}
          <div className="lg:col-span-5 bg-slate-950 text-white p-6 sm:p-8 rounded-3xl space-y-6 flex flex-col justify-between border border-slate-800">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Clinic Address Details</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {CLINIC_INFO.address.fullAddress}
                </p>
              </div>

              {/* Landmark Callout */}
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="text-xs font-bold text-sky-300 uppercase tracking-wider">Landmarks:</div>
                <p className="text-xs text-slate-300">
                  {CLINIC_INFO.address.landmark}
                </p>
              </div>

              {/* Phone & Communication */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Appointments & Inquiries Line:
                </div>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  id="loc-phone-link"
                  className="flex items-center gap-3 bg-slate-900 hover:bg-slate-800 p-3.5 rounded-xl border border-slate-800 transition-colors text-white font-bold text-sm"
                >
                  <Phone className="w-5 h-5 text-sky-400 shrink-0" />
                  <span>{CLINIC_INFO.phoneFormatted}</span>
                </a>

                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hello%20Gemini%20Dental%20Clinic,%20I%20would%20like%20to%20know%20more%20about%20appointments.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="loc-whatsapp-link"
                  className="flex items-center gap-3 bg-sky-950/60 hover:bg-sky-900/60 p-3.5 rounded-xl border border-sky-800/60 transition-colors text-sky-200 font-bold text-sm"
                >
                  <MessageSquare className="w-5 h-5 text-sky-400 shrink-0" />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>

              {/* Hours Notice */}
              <div className="flex items-start gap-3 bg-slate-900/60 p-3.5 rounded-xl text-xs text-slate-300 border border-slate-800">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-100">Consultation Schedule:</div>
                  <div className="text-slate-400 mt-0.5">Please call or WhatsApp ahead to confirm daily consultation timings.</div>
                </div>
              </div>
            </div>

            {/* Direct Google Maps Action */}
            <div className="pt-4 border-t border-slate-800">
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="btn-location-gmaps"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Map Embed Column */}
          <div className="lg:col-span-7 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 min-h-[380px] relative shadow-sm">
            <iframe
              title="Gemini Dental Clinic Location Map"
              src={CLINIC_INFO.googleMapsEmbedUrl}
              className="w-full h-full min-h-[380px] border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200 shadow-md text-xs font-semibold text-slate-800 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sky-600" />
              <span>NH-119, Kiratpur Road, Bijnor</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

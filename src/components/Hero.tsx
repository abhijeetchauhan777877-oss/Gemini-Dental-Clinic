import { Phone, Calendar, MapPin, Star, Shield, Sparkles, CheckCircle, Navigation } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import heroImage from '../assets/images/clinic_hero_banner_1786267142166.jpg';

interface HeroProps {
  onOpenAppointment: () => void;
}

export default function Hero({ onOpenAppointment }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-white overflow-hidden py-12 lg:py-20">
      {/* Background Subtle Grid & Accent Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text Content Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Rating & Trust Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-sky-500/30 text-xs">
              <span className="flex items-center text-amber-400 font-bold gap-1">
                <Star className="w-4 h-4 fill-amber-400" />
                {CLINIC_INFO.rating} / 5.0
              </span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-200 font-medium">100+ Verified Patient Reviews on Google Maps</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Advanced <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-200 to-blue-300">Dental Implants</span>, Laser & Pain-Free RCT in Bijnor
            </h1>

            {/* Sub-description grounded in facts */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
              Specialized dental care led by <strong className="text-sky-200 font-semibold">{CLINIC_INFO.doctor.name} ({CLINIC_INFO.doctor.qualifications})</strong> with over <strong className="text-sky-200 font-semibold">{CLINIC_INFO.doctor.experienceYears} years of experience</strong>. Expert artificial tooth implants, laser dentistry, ceramic caps, braces, and precision root canal treatment.
            </p>

            {/* Quick Feature Checklist */}
            <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-200 pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Painless Root Canal (RCT) Technology</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Permanent Artificial Teeth Implants</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Modern Soft-Laser Dental Care</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Ceramic Crowns, Caps & Braces</span>
              </div>
            </div>

            {/* CTAs Group */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={onOpenAppointment}
                id="hero-btn-book"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 text-white font-semibold text-sm shadow-lg shadow-sky-600/30 active:scale-98 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Patient Consultation</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.phone}`}
                id="hero-btn-call"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700/80 transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                <span>Call {CLINIC_INFO.phoneFormatted}</span>
              </a>

              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-btn-directions"
                className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sky-300 hover:text-white hover:bg-slate-800/60 font-semibold text-sm transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Address Banner */}
            <div className="flex items-start gap-2.5 pt-3 text-xs text-slate-400 border-t border-slate-800/80">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{CLINIC_INFO.address.fullAddress}</span>
            </div>

          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-700/60 shadow-2xl bg-slate-900 group">
              <img
                src={heroImage}
                alt="Gemini Dental Clinic Interior and Equipment"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 lg:h-[420px] object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

              {/* Floating Overlay Info Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 backdrop-blur-md p-4 rounded-xl border border-slate-700/80 text-white flex items-center justify-between gap-3 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center font-bold">
                    19+
                  </div>
                  <div>
                    <div className="font-semibold text-xs sm:text-sm text-slate-100">
                      {CLINIC_INFO.doctor.name}
                    </div>
                    <div className="text-xs text-sky-300 font-medium">
                      BDS, MDS • Senior Dental Surgeon
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-emerald-400">High Hygiene</div>
                  <div className="text-[10px] text-slate-400">Sterilized Care</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

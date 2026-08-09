import { MapPin, Phone, MessageSquare, Star, ArrowUp } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface FooterProps {
  onOpenAppointment: () => void;
}

export default function Footer({ onOpenAppointment }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand & Overview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-sky-500/20">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12,2A3,3 0 0,0 9,5C9,6.08 9.58,7.03 10.44,7.56C10.16,9.1 9.38,12.23 7.82,14.38C6.34,16.42 4.46,17.47 3,17.47C2.45,17.47 2,17.92 2,18.47C2,19.02 2.45,19.47 3,19.47C5.07,19.47 7.42,18.18 9.24,15.68C10.15,14.42 10.83,12.8 11.29,11.23C11.53,11.28 11.76,11.3 12,11.3C12.24,11.3 12.47,11.28 12.71,11.23C13.17,12.8 13.85,14.42 14.76,15.68C16.58,18.18 18.93,19.47 21,19.47C21.55,19.47 22,19.02 22,18.47C22,17.92 21.55,17.47 21,17.47C19.54,17.47 17.66,16.42 16.18,14.38C14.62,12.23 13.84,9.1 13.56,7.56C14.42,7.03 15,6.08 15,5A3,3 0 0,0 12,2M12,4A1,1 0 0,1 13,5A1,1 0 0,1 12,6A1,1 0 0,1 11,5A1,1 0 0,1 12,4Z" />
                </svg>
              </div>
              <div>
                <div className="font-extrabold text-white text-base">GEMINI DENTAL</div>
                <div className="text-xs text-sky-400 font-semibold uppercase tracking-wider">Implants & Laser Clinic</div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Specialized dental facility in Bijnor offering artificial tooth implants, laser dentistry, ceramic caps, braces, and pain-free root canals led by Dr. Hemant Rastogi (BDS, MDS).
            </p>

            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 w-fit">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>4.8 Rating based on 100+ Verified Google Maps Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <div className="font-bold uppercase tracking-wider text-white text-xs">Key Treatments</div>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#services" className="hover:text-sky-300">Root Canal Treatment (RCT)</a></li>
              <li><a href="#services" className="hover:text-sky-300">Artificial Teeth Implants</a></li>
              <li><a href="#services" className="hover:text-sky-300">Laser Dental Surgery</a></li>
              <li><a href="#services" className="hover:text-sky-300">Ceramic Crowns & Bridges</a></li>
              <li><a href="#services" className="hover:text-sky-300">Dental Braces Fixing</a></li>
              <li><a href="#services" className="hover:text-sky-300">Teeth Cleaning & Scaling</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3 text-xs">
            <div className="font-bold uppercase tracking-wider text-white text-xs">Direct Contact & Location</div>
            <div className="space-y-2 text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="text-white hover:text-sky-300 font-semibold">
                  {CLINIC_INFO.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:text-emerald-200">
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenAppointment}
                id="footer-btn-appointment"
                className="w-full py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                Book Patient Consultation
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
              Verified Google Profile
            </a>
            <button
              onClick={scrollToTop}
              id="footer-btn-scroll-top"
              className="flex items-center gap-1 text-sky-400 hover:text-sky-300 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

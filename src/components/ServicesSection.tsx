import { useState } from 'react';
import { Activity, ShieldCheck, Zap, Sparkles, Smile, Droplet, Sun, CheckCircle2, ArrowRight, Check } from 'lucide-react';
import { VERIFIED_SERVICES } from '../data/clinicData';
import { VerifiedService } from '../types';
import techImage from '../assets/images/dental_laser_tech_1786267156863.jpg';

interface ServicesSectionProps {
  onSelectServiceForAppointment: (serviceId: string) => void;
}

export default function ServicesSection({ onSelectServiceForAppointment }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'core' | 'cosmetic' | 'ortho' | 'preventive'>('all');

  const filteredServices = activeFilter === 'all'
    ? VERIFIED_SERVICES
    : VERIFIED_SERVICES.filter(s => s.category === activeFilter);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-6 h-6 text-sky-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-sky-600" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-500" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-indigo-600" />;
      case 'Smile': return <Smile className="w-6 h-6 text-blue-600" />;
      case 'Droplet': return <Droplet className="w-6 h-6 text-cyan-600" />;
      case 'Sun': return <Sun className="w-6 h-6 text-amber-600" />;
      default: return <CheckCircle2 className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider">
            Verified Dental Treatments
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Dental Care & Specialized Treatments
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            From pain-free root canals and artificial tooth implants to soft laser dentistry and orthodontic braces, experience patient-centered care in Bijnor.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-12">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'core', label: 'Implants, RCT & Laser' },
            { id: 'cosmetic', label: 'Crowns & Whitening' },
            { id: 'ortho', label: 'Braces & Orthodontics' },
            { id: 'preventive', label: 'Cleaning & Fillings' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              id={`filter-tab-${tab.id}`}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-sky-700 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-slate-50/70 border border-slate-200/90 rounded-2xl p-6 hover:shadow-lg hover:border-sky-300 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-xs border border-slate-200/60 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-700">
                    {service.category === 'core' ? 'Core Specialty' : service.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                    {service.fullDesc}
                  </p>
                </div>

                <ul className="space-y-2 pt-2 border-t border-slate-200/60 text-xs text-slate-700">
                  {service.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-4">
                <button
                  onClick={() => onSelectServiceForAppointment(service.id)}
                  id={`btn-inquire-${service.id}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-slate-300 hover:border-sky-600 hover:bg-sky-50 text-sky-800 font-semibold text-xs transition-colors cursor-pointer"
                >
                  <span>Book Consultation for {service.name.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Technology Banner with Generated Image */}
        <div className="mt-16 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 rounded-3xl overflow-hidden shadow-xl text-white p-6 sm:p-10 border border-slate-800">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Modern Technology Highlight
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Laser Dental Care & High-Precision Artificial Tooth Implants
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                At Gemini Dental Clinic, laser treatment provides gentle soft-tissue management, reduced bleeding, and faster healing times. Artificial tooth implants offer long-lasting stability, enabling you to eat, speak, and smile with confidence.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs text-sky-200">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Virtually Bloodless Soft Laser
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Biocompatible Titanium Implants
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Strict Equipment Sterilization
                </span>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-700/80 shadow-lg bg-slate-900">
                <img
                  src={techImage}
                  alt="Laser Dental Care and Dental Implant Model"
                  referrerPolicy="no-referrer"
                  className="w-full h-56 sm:h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

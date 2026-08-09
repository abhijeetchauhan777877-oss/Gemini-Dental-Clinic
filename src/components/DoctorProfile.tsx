import { UserCheck, Award, GraduationCap, Clock, ShieldCheck, HeartPulse, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface DoctorProfileProps {
  onOpenAppointment: () => void;
}

export default function DoctorProfile({ onOpenAppointment }: DoctorProfileProps) {
  const doctor = CLINIC_INFO.doctor;

  return (
    <section id="doctor" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl border border-slate-800 relative overflow-hidden">
          {/* Subtle Graphic Accents */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Doctor Avatar / Card */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <div className="relative">
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 p-1.5 shadow-xl">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-sky-300 font-bold text-5xl border-4 border-slate-950">
                    <UserCheck className="w-20 h-20 text-sky-300" />
                  </div>
                </div>
                <div className="absolute -bottom-3 bg-amber-400 text-slate-950 font-extrabold text-xs px-4 py-1 rounded-full shadow-md">
                  19+ Years Experience
                </div>
              </div>

              <div className="mt-6 space-y-1">
                <h3 className="text-2xl font-extrabold text-white">{doctor.name}</h3>
                <p className="text-sky-300 text-sm font-semibold">{doctor.qualifications}</p>
                <p className="text-slate-400 text-xs">{doctor.title}</p>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800 w-full grid grid-cols-2 gap-3 text-center">
                <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800">
                  <div className="text-sky-400 font-bold text-lg">MDS</div>
                  <div className="text-[11px] text-slate-400">Master of Dental Surgery</div>
                </div>
                <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800">
                  <div className="text-emerald-400 font-bold text-lg">19+ Yrs</div>
                  <div className="text-[11px] text-slate-400">Clinical Expertise</div>
                </div>
              </div>
            </div>

            {/* Right Biography & Expertise Column */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider mb-3">
                  <GraduationCap className="w-4 h-4 text-sky-300" />
                  Lead Dental Surgeon
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Experienced, Compassionate & Precision Dental Care
                </h2>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {doctor.about}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Key Focus Areas & Clinical Expertise:
                </h4>
                <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-200">
                  <div className="flex items-center gap-2 bg-slate-900/70 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Artificial Teeth Implants</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-900/70 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Painless Root Canal (RCT)</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-900/70 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Soft Laser Dental Surgery</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-900/70 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Orthodontic Braces & Caps</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <button
                  onClick={onOpenAppointment}
                  id="btn-doctor-consult"
                  className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  Consult Dr. Hemant Rastogi
                </button>
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Strict Sterilization & Patient Hygiene</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

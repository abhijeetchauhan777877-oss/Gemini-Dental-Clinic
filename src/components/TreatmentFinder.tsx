import { useState } from 'react';
import { HelpCircle, ArrowRight, Stethoscope, CheckCircle2 } from 'lucide-react';
import { SYMPTOM_HELP_ITEMS } from '../data/clinicData';

interface TreatmentFinderProps {
  onSelectServiceForAppointment: (serviceId: string) => void;
}

export default function TreatmentFinder({ onSelectServiceForAppointment }: TreatmentFinderProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentItem = SYMPTOM_HELP_ITEMS[selectedIndex];

  return (
    <section id="finder" className="py-16 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="w-3.5 h-3.5 text-sky-700" />
            Patient Symptom Guide
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Which Treatment Matches Your Dental Need?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Select your primary dental concern below to learn about recommended procedures at Gemini Dental Clinic.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Symptom Selection List */}
          <div className="lg:col-span-5 space-y-2">
            {SYMPTOM_HELP_ITEMS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                id={`symptom-item-${idx}`}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  selectedIndex === idx
                    ? 'bg-sky-700 text-white border-sky-800 shadow-md font-semibold'
                    : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    selectedIndex === idx ? 'bg-sky-800 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    0{idx + 1}
                  </div>
                  <span className="text-sm">{item.symptom}</span>
                </div>
                <ArrowRight className={`w-4 h-4 shrink-0 ${
                  selectedIndex === idx ? 'text-sky-200' : 'text-slate-400'
                }`} />
              </button>
            ))}
          </div>

          {/* Recommendation Display Box */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100">
                  Recommended Treatment
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-2">
                  {currentItem.recommendation}
                </h3>
              </div>
              <CheckCircle2 className="w-10 h-10 text-sky-600 shrink-0" />
            </div>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {currentItem.description}
            </p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
              <div className="font-semibold text-slate-900">Patient Care Assurance:</div>
              <div>All procedures are evaluated by Dr. Hemant Rastogi (BDS, MDS) with strict sterilization and patient safety protocols.</div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onSelectServiceForAppointment(currentItem.serviceId)}
                id="btn-symptom-request"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
              >
                <span>Request Consultation for {currentItem.recommendation}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

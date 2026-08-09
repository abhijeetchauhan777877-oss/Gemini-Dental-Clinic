import { useState } from 'react';
import { HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';
import { FAQS, CLINIC_INFO } from '../data/clinicData';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-sky-700" />
            Patient FAQs
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm">
            Answers to common questions regarding dental treatments at Gemini Dental Clinic in Bijnor.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  id={`faq-toggle-${idx}`}
                  className="w-full p-5 text-left font-bold text-slate-900 text-sm sm:text-base flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-sky-600' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Assistance Callout */}
        <div className="mt-10 p-6 bg-sky-50 rounded-2xl border border-sky-200 flex flex-wrap items-center justify-between gap-4 text-slate-800">
          <div>
            <div className="font-bold text-sky-900 text-sm sm:text-base">Have more questions about dental procedures?</div>
            <div className="text-xs text-sky-700">Contact Dr. Hemant Rastogi & staff directly via telephone or WhatsApp.</div>
          </div>
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            id="faq-call-btn"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-semibold text-xs transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Call Clinic {CLINIC_INFO.phoneFormatted}</span>
          </a>
        </div>

      </div>
    </section>
  );
}

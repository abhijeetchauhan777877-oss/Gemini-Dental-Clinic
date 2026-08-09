import { useState, useEffect, FormEvent } from 'react';
import { X, Calendar, Phone, MessageSquare, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { CLINIC_INFO, VERIFIED_SERVICES } from '../data/clinicData';
import { AppointmentFormData } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export default function AppointmentModal({ isOpen, onClose, preselectedServiceId }: AppointmentModalProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    patientName: '',
    phone: '',
    preferredDate: '',
    preferredTimeSlot: 'Morning (10:00 AM - 1:00 PM)',
    serviceId: preselectedServiceId || 'rct',
    symptomsNote: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setFormData(prev => ({ ...prev, serviceId: preselectedServiceId }));
    }
  }, [preselectedServiceId]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedServiceObj = VERIFIED_SERVICES.find(s => s.id === formData.serviceId);

  const generateWhatsAppMsg = () => {
    const text = `Hello Gemini Dental Clinic,%0A%0AI would like to request a consultation appointment:%0A- *Name:* ${encodeURIComponent(formData.patientName)}%0A- *Phone:* ${encodeURIComponent(formData.phone)}%0A- *Treatment:* ${encodeURIComponent(selectedServiceObj?.name || 'General Dental Consultation')}%0A- *Preferred Date:* ${encodeURIComponent(formData.preferredDate || 'Earliest Available')}%0A- *Time Slot:* ${encodeURIComponent(formData.preferredTimeSlot)}%0A- *Note:* ${encodeURIComponent(formData.symptomsNote || 'N/A')}`;
    return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in-50">
      <div 
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-slate-950 text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-300 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base sm:text-lg">Request Dental Consultation</h3>
              <p className="text-xs text-slate-300">Gemini Dental Implants & Laser Clinic, Bijnor</p>
            </div>
          </div>
          <button
            onClick={onClose}
            id="btn-close-modal"
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.patientName}
                  onChange={e => setFormData({ ...formData, patientName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 text-sm text-slate-900 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Mobile / Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 9876543210"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 text-sm text-slate-900 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Treatment Required
                </label>
                <select
                  value={formData.serviceId}
                  onChange={e => setFormData({ ...formData, serviceId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 text-sm text-slate-900 outline-hidden bg-white"
                >
                  {VERIFIED_SERVICES.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                  <option value="general">General Checkup / Other Concern</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={e => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:border-sky-600 text-xs text-slate-900 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Time Slot
                  </label>
                  <select
                    value={formData.preferredTimeSlot}
                    onChange={e => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 focus:border-sky-600 text-xs text-slate-900 outline-hidden bg-white"
                  >
                    <option>Morning (10:00 AM - 1:00 PM)</option>
                    <option>Evening (4:00 PM - 8:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Dental Problem / Symptoms Note (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe any tooth pain, sensitivity, or treatment questions..."
                  value={formData.symptomsNote}
                  onChange={e => setFormData({ ...formData, symptomsNote: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:border-sky-600 text-xs text-slate-900 outline-hidden"
                />
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  id="btn-submit-appointment"
                  className="w-full py-3 px-4 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  Confirm Request Details
                </button>
                <p className="text-[11px] text-slate-500 text-center">
                  Or call directly for immediate assistance: <strong className="text-slate-800">{CLINIC_INFO.phoneFormatted}</strong>
                </p>
              </div>

            </form>
          ) : (
            <div className="text-center py-4 space-y-5 animate-in zoom-in-95">
              <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center text-sky-600 mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-xl font-extrabold text-slate-900">Request Details Recorded!</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Thank you, <strong className="text-slate-800">{formData.patientName}</strong>. You can now send this request directly to Gemini Dental Clinic via WhatsApp or Phone Call.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left text-xs space-y-1.5">
                <div className="font-bold text-slate-800">Appointment Request Summary:</div>
                <div>• <strong>Treatment:</strong> {selectedServiceObj?.name || 'Consultation'}</div>
                <div>• <strong>Phone:</strong> {formData.phone}</div>
                <div>• <strong>Preferred Slot:</strong> {formData.preferredDate || 'Earliest'} ({formData.preferredTimeSlot})</div>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href={generateWhatsAppMsg()}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="btn-modal-send-whatsapp"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm shadow-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Send Request via WhatsApp</span>
                </a>

                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  id="btn-modal-call-clinic"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-xs transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-600" />
                  <span>Call Clinic Line ({CLINIC_INFO.phoneFormatted})</span>
                </a>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="text-xs text-slate-500 underline pt-2 block mx-auto hover:text-slate-800"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

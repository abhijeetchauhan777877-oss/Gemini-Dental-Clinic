import { Star, MessageSquare, ShieldCheck, Quote, ExternalLink } from 'lucide-react';
import { CLINIC_INFO, VERIFIED_REVIEWS } from '../data/clinicData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Badge */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-200">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            4.8 ★ Google Maps Reviews
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Patient Reviews Say About Gemini Dental Clinic
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Verified feedback from patients in Bijnor highlighting our commitment to gentle treatment, hygiene, and long-term results.
          </p>

          {/* Google Score Badge */}
          <div className="pt-2 flex items-center justify-center gap-3">
            <div className="bg-white px-5 py-2.5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="text-2xl font-extrabold text-slate-900">4.8</div>
              <div className="text-left">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <div className="text-[11px] text-slate-500 font-medium">100+ Google Reviews</div>
              </div>
            </div>

            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="reviews-view-google"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-semibold text-xs shadow-xs transition-colors"
            >
              <span>View All on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {VERIFIED_REVIEWS.map(rev => (
            <div
              key={rev.id}
              id={`review-card-${rev.id}`}
              className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-amber-300 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-amber-400 gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">{rev.source}</span>
                </div>

                <Quote className="w-8 h-8 text-slate-200" />

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm">{rev.author}</div>
                  <div className="text-xs text-sky-700 font-semibold">Treatment: {rev.treatmentMentioned}</div>
                </div>
                <div className="flex items-center gap-1 text-emerald-700 text-[11px] bg-emerald-50 px-2.5 py-1 rounded-full font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

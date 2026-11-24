import { Star, CheckCircle2, Quote, Phone, Mail, Award } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dr. Marcus & Elena Vance",
      relocation: "Relocated from Cambridge, MA",
      rating: 5,
      date: "September 2026",
      quote:
        "The commute to North Station is effortless on the MBTA rail. Having a private 2-car garage and the walk-up attic gave our family twice the square footage of our old condo at half the price. Exceptional build quality.",
    },
    {
      name: "Sarah & Michael Chen",
      relocation: "First-Time Boston Homebuyers",
      rating: 5,
      date: "August 2026",
      quote:
        "The chef's kitchen with the quartz island is stunning. We hosted Thanksgiving for 14 people effortlessly. The 6-month builder warranty and $15,000 closing credit made this the easiest real estate decision we've ever made.",
    },
    {
      name: "David & Chloe Miller",
      relocation: "Moved from South Boston",
      rating: 5,
      date: "October 2026",
      quote:
        "Zero repair surprises. It is truly 100% turnkey. The energy efficiency is remarkable—our winter heating bills are over 50% lower than our old drafty Victorian in Dorchester. Highly recommend!",
    },
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-navy-900/10 text-navy-900 text-xs font-bold uppercase tracking-widest mb-3 border border-navy-900/15">
            <Star className="w-3.5 h-3.5 mr-1.5 text-amber-500 fill-amber-500" />
            Verified Buyer Reviews &amp; Social Proof
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            Loved by Boston Commuter Families
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Read how moving to a turnkey, newly constructed home transformed daily life for recent Massachusetts buyers.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-cream-50 rounded-2xl p-7 border border-slate-200 shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-amber-500 fill-amber-500"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">{item.date}</span>
                </div>

                <Quote className="w-8 h-8 text-terracotta-500/20 mb-2" />

                <p className="text-sm text-slate-700 leading-relaxed italic mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-navy-900 text-sm">{item.name}</h4>
                  <p className="text-xs text-slate-500">{item.relocation}</p>
                </div>
                <span className="inline-flex items-center text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium border border-emerald-100">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Verified Buyer
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Listing Agent Spotlight Card (Matching mockup Joon Agente / Joel Rubiera) */}
        <div className="bg-gradient-to-r from-navy-900 to-navy-850 rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-terracotta-500 to-amber-400 p-1 shrink-0 shadow-lg">
            <div className="w-full h-full rounded-full bg-navy-900 flex items-center justify-center text-white font-serif font-black text-3xl">
              JR
            </div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
              <h3 className="font-serif font-bold text-xl text-white">Joel Rubiera</h3>
              <span className="bg-terracotta-500/20 text-terracotta-400 border border-terracotta-500/40 text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                Listing Specialist
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Boston Premier Living • Licensed Massachusetts Realtor
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 italic">
              "We pride ourselves on 100% transparency. When you tour 976 Broadway, you get full access to the building permits, inspection reports, and architectural specifications with no pressure."
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-semibold">
              <a
                href="tel:6173889697"
                className="flex items-center text-amber-400 hover:text-white transition"
              >
                <Phone className="w-3.5 h-3.5 mr-1 text-terracotta-400" />
                (617) 388-9697 (Call or Text)
              </a>
              <a
                href="mailto:joelrubiera@gmail.com"
                className="flex items-center text-slate-300 hover:text-white transition"
              >
                <Mail className="w-3.5 h-3.5 mr-1 text-slate-400" />
                joelrubiera@gmail.com
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <a
              href="#schedule-tour"
              className="py-3 px-5 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs uppercase tracking-wider transition shadow-md whitespace-nowrap block text-center"
            >
              Meet Agent On-Site
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

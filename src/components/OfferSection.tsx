import { Tag, ShieldCheck, DollarSign, Zap, Clock, ArrowRight, Gift } from "lucide-react";

export default function OfferSection() {
  const offers = [
    {
      badge: "Preferred Lender Incentive",
      title: "$15,000 Closing Credit or 2-1 Rate Buydown",
      description:
        "Receive up to $15,000 credit towards your loan closing costs, or apply it directly to lower your mortgage interest rate by up to 2% in year one. Save hundreds every month.",
      icon: DollarSign,
      highlight: "$15,000 In Savings",
      popular: true,
    },
    {
      badge: "Peace of Mind",
      title: "Complimentary 6-Month Builder Warranty",
      description:
        "Zero repair stress. Full bumper-to-bumper warranty covering mechanical systems, high-efficiency dual-zone HVAC, plumbing, electrical, and structural components. $0 deductible.",
      icon: ShieldCheck,
      highlight: "100% Free Coverage",
      popular: false,
    },
    {
      badge: "Move-In Tech Bonus",
      title: "Smart Home & Energy Efficiency Package",
      description:
        "Includes Google Nest dual-zone smart climate control, keyless digital deadbolt entry, integrated smart garage openers, and ring visual security installed before closing.",
      icon: Zap,
      highlight: "Valued at $3,500",
      popular: false,
    },
  ];

  return (
    <section id="offer" className="py-20 bg-gradient-to-b from-cream-50 to-white relative overflow-hidden">
      {/* Subtle decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-terracotta-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-terracotta-500/10 text-terracotta-600 text-xs font-bold uppercase tracking-widest mb-3 border border-terracotta-500/20">
            <Gift className="w-3.5 h-3.5 mr-1.5" />
            Limited-Time Builder Incentives
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            Special Buyer Offers &amp; Closing Credits
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Take advantage of exclusive new construction buyer credits designed to lower your monthly mortgage payments and provide total peace of mind for your family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 shadow-lg flex flex-col justify-between ${
                  offer.popular
                    ? "border-2 border-terracotta-500 ring-4 ring-terracotta-500/10 shadow-terracotta-500/10"
                    : "border border-slate-200 hover:border-slate-300"
                }`}
              >
                {offer.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-terracotta-500 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                    Most Popular Buyer Choice
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start mb-5">
                    <div className="w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center text-white shadow-md">
                      <Icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <span className="text-xs font-bold text-terracotta-600 bg-terracotta-50 px-2.5 py-1 rounded-md border border-terracotta-100">
                      {offer.highlight}
                    </span>
                  </div>

                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                    {offer.badge}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-navy-900 mb-3 leading-snug">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href="#schedule-tour"
                    className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition flex items-center justify-center group ${
                      offer.popular
                        ? "bg-terracotta-500 hover:bg-terracotta-600 text-white shadow-sm"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                    }`}
                  >
                    Claim This Incentive
                    <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Urgency countdown bar */}
        <div className="mt-12 bg-navy-900 text-white rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-800 shadow-md">
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <div className="w-9 h-9 rounded-full bg-terracotta-500/20 text-terracotta-400 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                Incentive Window Active for Q4 2026
              </p>
              <p className="text-xs text-slate-400">
                Credits apply to prospective buyers who schedule their private walk-through this week.
              </p>
            </div>
          </div>
          <a
            href="#schedule-tour"
            className="px-5 py-2 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs uppercase tracking-wider transition shrink-0"
          >
            Lock In Rate Buydown
          </a>
        </div>
      </div>
    </section>
  );
}

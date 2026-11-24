import { Award, ShieldCheck, CheckCircle2, FileCheck2, Building2, Scale } from "lucide-react";

export default function AuthoritySection() {
  const credentials = [
    {
      icon: Award,
      title: "2026 MA Stretch Energy Code",
      detail: "HERS Index ~50 certified. Tested for maximum thermal efficiency and low energy bills.",
    },
    {
      icon: FileCheck2,
      title: "IRC 2015 / MA 9th Edition",
      detail: "Engineered and permitted strictly under Massachusetts State Building Code standards.",
    },
    {
      icon: ShieldCheck,
      title: "100% Lead-Free & Asbestos-Free",
      detail: "New construction safety guarantee — complete health protection for children and families.",
    },
    {
      icon: Building2,
      title: "Colonial Drafting Architecture",
      detail: "Designed by Alan Carrell & William Gallant. Traditional New England structural integrity.",
    },
    {
      icon: Scale,
      title: "Equal Housing Opportunity",
      detail: "Committed to the letter and spirit of U.S. policy for the achievement of equal housing.",
    },
    {
      icon: CheckCircle2,
      title: "Licensed MA Broker Representation",
      detail: "Member of the National Association of Realtors (NAR) & Greater Boston Real Estate Board.",
    },
  ];

  return (
    <section className="py-16 bg-navy-900 text-white border-y border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-2">
            Authority &amp; Construction Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
            Verified Architectural &amp; Building Credentials
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Every aspect of 976 Broadway was inspected, verified, and certified by licensed Massachusetts authorities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <div
                key={idx}
                className="bg-navy-850/80 border border-slate-700/80 rounded-xl p-5 hover:border-terracotta-500/60 transition-colors shadow-md flex items-start space-x-4"
              >
                <div className="w-10 h-10 rounded-lg bg-navy-800 text-terracotta-400 flex items-center justify-center shrink-0 border border-slate-700">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm mb-1">{cred.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{cred.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Real Estate Seals & Compliance Logos */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-75">
          <div className="flex items-center space-x-2 text-slate-300 text-xs font-semibold">
            <svg className="w-6 h-6 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 9.5V21h7v-6h6v6h7V9.5L12 2zm0 3.3l5.5 4.125V18.5h-2v-6H8.5v6h-2V9.425L12 5.3z" />
            </svg>
            <span>EQUAL HOUSING OPPORTUNITY</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-300 text-xs font-semibold">
            <span className="font-serif font-bold text-base tracking-widest text-slate-200">REALTOR®</span>
            <span className="text-[10px] text-slate-400">GREATER BOSTON</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-300 text-xs font-semibold">
            <span className="font-mono font-bold text-amber-400 text-sm">MLS®</span>
            <span className="text-[10px] text-slate-400">PIN MULTIPLE LISTING</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-300 text-xs font-semibold">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>ENERGY STAR COMPLIANT</span>
          </div>
        </div>
      </div>
    </section>
  );
}

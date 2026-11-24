import { ShieldCheck, CheckCircle2, Wrench, Sparkles, FileText, PhoneCall } from "lucide-react";

export default function WarrantyInstallationSection() {
  const coverageItems = [
    {
      title: "Dual-Zone HVAC & Heat Pump",
      desc: "Complete coverage for heating, cooling, compressors, and digital thermostat calibration.",
    },
    {
      title: "Full Plumbing & Fixtures",
      desc: "All hot/cold supply lines, sewer connections, toilets, faucets, and water heater guaranteed.",
    },
    {
      title: "Electrical System & Lighting",
      desc: "Main 200A breaker panel, wiring, GFCI circuits, switches, and hardwired smoke alarms.",
    },
    {
      title: "Roofing & Weatherproof Envelope",
      desc: "Architectural shingles, gutters, downspouts, vinyl siding, and flashing against any leaks.",
    },
    {
      title: "Windows, Doors & Locks",
      desc: "Argon gas thermal seal integrity, smooth sash operation, exterior deadbolts, and door alignment.",
    },
    {
      title: "Kitchen Cabinetry & Quartz Tops",
      desc: "Soft-close hinge adjustments, drawer guides, quartz countertop seams, and undermount sink seal.",
    },
  ];

  return (
    <section id="warranty" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-navy-900 to-navy-850 rounded-3xl p-8 sm:p-12 text-white shadow-2xl border border-slate-800">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-3 border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 mr-1.5" />
              Turnkey Delivery &amp; Warranty
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              Turnkey Move-in Ready with Free 6-Month Builder Warranty
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Forget the stress of buying an older home and wondering what will break next month. At 976 Broadway, every single system is brand new and backed by our comprehensive 6-month builder warranty with $0 deductible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {coverageItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-navy-800/60 rounded-xl p-5 border border-slate-700/80 flex items-start space-x-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-white mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 3 Move-In Perks */}
          <div className="pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex items-center space-x-3 justify-center sm:justify-start">
              <div className="w-10 h-10 rounded-lg bg-terracotta-500/20 text-terracotta-400 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-white text-sm font-semibold">Free 3rd-Party Inspection</strong>
                <span className="text-xs text-slate-400">Independent report provided</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 justify-center sm:justify-start">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-white text-sm font-semibold">White-Glove Deep Cleaning</strong>
                <span className="text-xs text-slate-400">Pristine before key handover</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 justify-center sm:justify-start">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-white text-sm font-semibold">Dedicated Builder Hotline</strong>
                <span className="text-xs text-slate-400">Rapid response for questions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

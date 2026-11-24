import { Check, X, Minus, HelpCircle, ShieldAlert } from "lucide-react";

export default function ComparisonTableSection() {
  const comparisonData = [
    {
      feature: "5-Year Estimated Maintenance Cost",
      turnkey: "$0 (Covered by 6-Mo Warranty & New Systems)",
      resale: "$35,000 – $65,000 (Roof, boiler, pipe risk)",
      spec: "$10,000 – $20,000 (Budget components)",
      highlight: true,
    },
    {
      feature: "Energy Efficiency & Heating Code",
      turnkey: "2026 MA Stretch Energy Code (HERS ~50)",
      resale: "Outdated 1970s Insulation (HERS 130+)",
      spec: "Standard Base Code (HERS ~75)",
      highlight: false,
    },
    {
      feature: "Chef's Kitchen & Quartz Island",
      turnkey: "Included (Quartz Island + Shaker Cabinets)",
      resale: "Outdated Cabinets (Requires $40K+ remodel)",
      spec: "Builder-grade laminate / Upgrade fee",
      highlight: false,
    },
    {
      feature: "Walk-Up 3rd Floor Expandable Attic",
      turnkey: "Included (864 SF Walk-up with Dormers)",
      resale: "Rare / Crawlspace only",
      spec: "Unfinished truss attic",
      highlight: true,
    },
    {
      feature: "Attached 2-Car Heated Garage",
      turnkey: "Included (Drive-in + EV Ready)",
      resale: "Often Street Parking or 1-Car Detached",
      spec: "1-Car or tandem parking",
      highlight: false,
    },
    {
      feature: "Full Builder Guarantee",
      turnkey: "6-Month Comprehensive Warranty ($0 Deductible)",
      resale: "None — Sold strictly 'As-Is'",
      spec: "30-Day limited builder punchlist",
      highlight: true,
    },
    {
      feature: "Exclusive Buyer Closing Credit",
      turnkey: "Up to $15,000 Closing Credit / Rate Buydown",
      resale: "None (Bidding wars & concessions waived)",
      spec: "None or limited lender tied",
      highlight: true,
    },
  ];

  return (
    <section id="comparison" className="py-20 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-navy-900/10 text-navy-900 text-xs font-bold uppercase tracking-widest mb-3 border border-navy-900/15">
            Head-to-Head Value Comparison
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            See How 976 Broadway Compares
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Compare side-by-side against older Boston resale properties and typical generic builds. The difference in true cost of ownership is unmistakable.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-5 px-6 text-sm font-bold text-navy-900 w-1/3 bg-slate-50/70">
                    Feature / Property Standard
                  </th>
                  <th className="py-5 px-6 text-sm font-serif font-bold text-white bg-navy-900 w-1/3 relative shadow-md">
                    <div className="flex items-center justify-between">
                      <span>976 Broadway (Colonial)</span>
                      <span className="text-[10px] bg-terracotta-500 text-white font-sans font-bold uppercase px-2 py-0.5 rounded-full">
                        Recommended
                      </span>
                    </div>
                  </th>
                  <th className="py-5 px-6 text-xs font-bold text-slate-600 w-1/3 bg-slate-50/70">
                    Average Boston Resale (1960–1980)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {comparisonData.map((row, index) => (
                  <tr
                    key={index}
                    className={`transition-colors hover:bg-slate-50/80 ${
                      row.highlight ? "bg-amber-50/30" : ""
                    }`}
                  >
                    <td className="py-4 px-6 font-semibold text-slate-800">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 font-bold text-navy-900 bg-navy-900/5 border-x border-navy-900/10">
                      <div className="flex items-start">
                        <Check className="w-4 h-4 text-emerald-600 mr-2 mt-0.5 shrink-0" />
                        <span>{row.turnkey}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      <div className="flex items-start">
                        <X className="w-4 h-4 text-red-500 mr-2 mt-0.5 shrink-0" />
                        <span>{row.resale}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 p-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center sm:text-left">
              * Savings based on standard MA average residential remodeling, energy heating audits, and typical insurance deductibles.
            </p>
            <a
              href="#schedule-tour"
              className="py-2.5 px-6 rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition shadow-sm whitespace-nowrap"
            >
              Tour This Turnkey Home
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

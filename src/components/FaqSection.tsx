"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Is there a Homeowners Association (HOA) or monthly maintenance fee?",
      a: "No! 976 Broadway is a 100% fee-simple single family colonial home. There are zero HOA fees, zero condo fees, and no restrictive association rules. You own the land, home, private driveway, and yard entirely.",
    },
    {
      q: "How does the commute into downtown Boston work?",
      a: "You have rapid direct access to Boston. The Haverhill and Bradford MBTA Commuter Rail stations are only minutes away, offering an express train straight into Boston North Station in approximately 45–50 minutes. For drivers, Interstate 495 is only 3 minutes away with convenient connections to I-93 and Route 1.",
    },
    {
      q: "How do I claim the $15,000 builder closing cost or rate buydown incentive?",
      a: "Buyers who schedule a private tour through this landing page and proceed to a purchase and sale agreement are eligible for our builder closing incentive. This can be credited directly towards your closing costs or applied as a 2-1 mortgage rate buydown through our preferred lender to significantly lower your first year's monthly payment.",
    },
    {
      q: "What does the Free 6-Month Builder Warranty cover?",
      a: "Our warranty is $0 deductible and covers all major mechanical systems: high-efficiency dual-zone HVAC heat pump, electrical panels and wiring, plumbing supply lines and fixtures, exterior roof and siding waterproofing, and interior finish adjustments.",
    },
    {
      q: "Can I bring my own Buyer's Agent / Realtor?",
      a: "Absolutely. We warmly welcome buyer agents and honor standard cooperating broker commissions. Simply have your agent register with us or attend your private walk-through.",
    },
    {
      q: "What are the estimated utility costs compared to an older Boston home?",
      a: "Because 976 Broadway was constructed to the stringent 2026 Massachusetts Stretch Energy Code with spray insulation and high-SEER heat pumps, your heating and cooling costs are estimated to be 40%–60% lower than an older resale home in Greater Boston, averaging around $150–$220/month.",
    },
    {
      q: "How quickly can we close and move in?",
      a: "The home is 100% finished and turnkey move-in ready. Once your financing or cash offer is approved, closing can occur in as little as 21 to 30 days.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-cream-50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-navy-900/10 text-navy-900 text-xs font-bold uppercase tracking-widest mb-3 border border-navy-900/15">
            <HelpCircle className="w-3.5 h-3.5 mr-1.5 text-terracotta-500" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
            Common Buyer Questions
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Everything you need to know about purchasing 976 Broadway, financing incentives, and moving to the Boston commuter corridor.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full py-4.5 px-6 text-left flex justify-between items-center space-x-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif font-bold text-base sm:text-lg text-navy-900">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-terracotta-500" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-700">
            Have a question not listed here? Our Boston property specialist is on standby.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs font-bold">
            <a
              href="tel:6173889697"
              className="text-terracotta-600 hover:text-terracotta-700 underline"
            >
              Call or Text (617) 388-9697
            </a>
            <span className="text-slate-300">•</span>
            <a
              href="mailto:joelrubiera@gmail.com"
              className="text-navy-900 hover:text-terracotta-600 underline"
            >
              Email Joel Rubiera Directly
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

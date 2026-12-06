import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Haverhill Premier Living — 976 Broadway",
  description:
    "Terms of Service and SMS Messaging Terms for 976 Broadway, Haverhill, MA — Haverhill Premier Living / Boston Premier Living.",
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-slate-800">
      {/* Top Bar */}
      <header className="w-full bg-white border-b border-slate-100 py-4 px-4 sm:px-8 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <Link href="/" className="group shrink-0">
            <span className="block font-serif font-black text-xl sm:text-2xl tracking-tight leading-none text-navy-900">
              Haverhill
            </span>
            <span className="block text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.25em] opacity-65 uppercase mt-0.5 text-navy-900">
              PREMIER LIVING
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <a
              href="tel:6173889697"
              className="hidden sm:inline-flex items-center font-bold text-sm text-navy-900 hover:opacity-80 transition"
            >
              <Phone className="w-4 h-4 mr-1.5 text-terracotta-500" />
              (617) 388-9697
            </a>
            <Link
              href="/"
              className="inline-flex items-center px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-semibold transition"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
              Back to Property
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-10 sm:py-14 px-4 sm:px-8">
        <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
          <header className="border-b border-slate-100 pb-6 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-900/5 text-navy-900 text-[11px] font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5 text-terracotta-500" />
              Terms &amp; Conditions
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
              Terms of Service
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Effective Date: December 2026 • Haverhill Premier Living / Boston Premier Living • 976 Broadway, Haverhill, MA 01832
            </p>
          </header>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              1. Acceptance of Terms &amp; Property Disclaimer
            </h2>
            <p>
              By accessing or using this website and submitting an inquiry for <strong>976 Broadway, Haverhill, MA 01832</strong>, you agree to be bound by these Terms of Service and our{" "}
              <Link href="/privacy" className="text-terracotta-600 font-semibold hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
            <p>
              All property dimensions, square footage, architectural layouts, visual renderings, builder specifications, and availability information presented on this website are deemed reliable but are not guaranteed and should be independently verified by prospective buyers. The property is subject to prior sale, price change, or withdrawal from the market without notice.
            </p>
          </section>

          <section className="rounded-xl bg-navy-900 text-white p-5 sm:p-6 space-y-3 border border-slate-800">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
              2. SMS / Text Messaging Terms &amp; Conditions (TCPA &amp; CTIA)
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              <strong className="text-white">Program Name:</strong> Haverhill Premier Living / Boston Premier Living Tour &amp; Property Alerts.
            </p>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              <strong className="text-white">Program Description:</strong> By submitting your mobile number and requesting a private showing or property information, you consent to receive transactional SMS notifications, appointment confirmations, and direct follow-up communications from Joel Rubiera / Haverhill Premier Living regarding 976 Broadway, Haverhill, MA.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <li>
                <strong className="text-white">Message Frequency:</strong> Message frequency varies depending on your scheduled showing and inquiry activity.
              </li>
              <li>
                <strong className="text-white">Message &amp; Data Rates:</strong> Message and data rates may apply from your wireless carrier.
              </li>
              <li>
                <strong className="text-white">Opt-Out Instructions:</strong> You can cancel SMS notifications at any time by replying <strong className="text-white">STOP</strong> to any message. After sending STOP, you will receive one final confirmation message and no further SMS messages will be sent unless you opt back in.
              </li>
              <li>
                <strong className="text-white">Support / Help:</strong> For help at any time, reply <strong className="text-white">HELP</strong>, email{" "}
                <a href="mailto:joel@offersboston.com" className="underline text-amber-300 hover:text-white">
                  joel@offersboston.com
                </a>
                , or call{" "}
                <a href="tel:6173889697" className="underline text-amber-300 hover:text-white">
                  (617) 388-9697
                </a>
                .
              </li>
              <li>
                <strong className="text-white">Carrier Disclaimer:</strong> Wireless carriers are not liable for delayed or undelivered messages.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              3. Equal Housing Opportunity &amp; Fair Housing Compliance
            </h2>
            <p>
              All real estate advertised herein is subject to the Federal Fair Housing Act and Massachusetts Fair Housing laws, which make it illegal to advertise any preference, limitation, or discrimination based on race, color, religion, sex, handicap, familial status, sexual orientation, gender identity, or national origin.
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              4. Intellectual Property, Liability &amp; Governing Law
            </h2>
            <p>
              All photographs, architectural descriptions, branding, and content on this site belong to Boston Premier Living / Haverhill Premier Living and may not be reproduced or redistributed without written permission. To the fullest extent permitted by law, this site is provided &ldquo;as is&rdquo; without warranties of any kind. These Terms of Service are governed by the laws of the Commonwealth of Massachusetts.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm space-y-1 text-slate-700 mt-3">
              <p className="font-bold text-navy-900">Contact Information</p>
              <p>Haverhill Premier Living / Boston Premier Living • 976 Broadway, Haverhill, MA 01832</p>
              <p>
                Email:{" "}
                <a href="mailto:joel@offersboston.com" className="text-terracotta-600 hover:underline">
                  joel@offersboston.com
                </a>{" "}
                • Phone:{" "}
                <a href="tel:6173889697" className="text-terracotta-600 hover:underline">
                  (617) 388-9697
                </a>
              </p>
            </div>
          </section>
        </article>
      </main>

      {/* Bottom Legal Bar */}
      <footer className="w-full bg-navy-900 text-slate-300 py-6 px-4 sm:px-8 border-t border-slate-800">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>© 2026 Boston Premier Living • 976 Broadway, Haverhill, MA 01832</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-white underline-offset-2 hover:underline">
              Home
            </Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-white underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

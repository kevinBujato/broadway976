import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Haverhill Premier Living — 976 Broadway",
  description:
    "Privacy Policy and SMS/Mobile Messaging terms for 976 Broadway, Haverhill, MA — Haverhill Premier Living / Boston Premier Living.",
};

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="w-3.5 h-3.5 text-terracotta-500" />
              Legal &amp; SMS Privacy Compliance
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Effective Date: December 2026 • Haverhill Premier Living / Boston Premier Living • 976 Broadway, Haverhill, MA 01832
            </p>
          </header>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">1. Overview</h2>
            <p>
              Haverhill Premier Living / Boston Premier Living (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy and is committed to protecting the personal information you share when inquiring about the residential property located at <strong>976 Broadway, Haverhill, MA 01832</strong> through{" "}
              <span className="font-medium text-navy-900">broadway976.offersboston.com</span>.
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">2. Information We Collect</h2>
            <p>When you submit a tour request or property inquiry form on our website, we collect only the information you voluntarily provide:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Full name</li>
              <li>Mobile phone number</li>
              <li>Email address</li>
              <li>Preferred showing date and time</li>
              <li>Self-reported mortgage pre-approval or financing status</li>
            </ul>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">3. How We Use Your Information</h2>
            <p>We use your information strictly to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Schedule, confirm, and coordinate private in-person or virtual property tours.</li>
              <li>Send property specifications, disclosures, and follow-up details you requested.</li>
              <li>Respond to questions via phone call, email, or SMS text message regarding 976 Broadway, Haverhill, MA.</li>
            </ul>
          </section>

          {/* Highlighted US Toll-Free / CTIA Mandatory SMS Clause */}
          <section className="rounded-xl bg-navy-900 text-white p-5 sm:p-6 space-y-3 border border-slate-800">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
              4. SMS / Mobile Messaging Privacy (TCPA &amp; Carrier Compliance)
            </h2>
            <p className="text-sm leading-relaxed text-slate-100 font-medium">
              No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <li>
                <strong className="text-white">Message Frequency:</strong> Message frequency varies depending on your tour request and active inquiry status.
              </li>
              <li>
                <strong className="text-white">Rates:</strong> Message and data rates may apply according to your mobile carrier plan.
              </li>
              <li>
                <strong className="text-white">Opt-Out:</strong> You may opt out of SMS messages at any time by replying <strong className="text-white">STOP</strong>.
              </li>
              <li>
                <strong className="text-white">Help:</strong> For assistance, reply <strong className="text-white">HELP</strong>, email{" "}
                <a href="mailto:joel@offersboston.com" className="underline text-amber-300 hover:text-white">
                  joel@offersboston.com
                </a>
                , or call{" "}
                <a href="tel:6173889697" className="underline text-amber-300 hover:text-white">
                  (617) 388-9697
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              5. Cookies, Analytics &amp; Advertising Technologies
            </h2>
            <p>
              Our website uses essential cookies and measurement tags (such as Google Tag Manager, Google Ads, and Meta advertising analytics) to evaluate campaign performance, prevent spam, and remember your language preference. You can disable or clear cookies at any time in your browser settings.
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              6. Data Security, Retention &amp; Your Rights
            </h2>
            <p>
              We store inquiry records using encrypted cloud infrastructure and restrict administrative access to authorized listing personnel. We retain contact records only as long as necessary to fulfill your property inquiry and comply with applicable real estate and telecommunications recordkeeping laws. To request access to, correction of, or deletion of your personal data, email{" "}
              <a href="mailto:joel@offersboston.com" className="text-terracotta-600 font-semibold hover:underline">
                joel@offersboston.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-navy-900">
              7. Equal Housing Opportunity &amp; Contact Information
            </h2>
            <p>
              We are pledged to the letter and spirit of U.S. policy for the achievement of equal housing opportunity throughout the Nation.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm space-y-1 text-slate-700">
              <p className="font-bold text-navy-900">Haverhill Premier Living / Boston Premier Living</p>
              <p>Listing Specialist: Joel Rubiera</p>
              <p>Property Address: 976 Broadway, Haverhill, MA 01832</p>
              <p>
                Email:{" "}
                <a href="mailto:joel@offersboston.com" className="text-terracotta-600 hover:underline">
                  joel@offersboston.com
                </a>
              </p>
              <p>
                Phone:{" "}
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
            <Link href="/terms" className="hover:text-white underline-offset-2 hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

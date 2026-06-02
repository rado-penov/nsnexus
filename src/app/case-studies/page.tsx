import Link from "next/link";

const caseStudies = [
  {
    tag: "Integration",
    industry: "Retail & E-Commerce",
    title: "Eliminating 15 hours of weekly manual data entry for a London fashion brand",
    challenge:
      "A growing DTC brand was manually exporting Shopify orders and re-keying them into NetSuite every evening. Errors were constant, stock levels were always out of sync, and the finance team couldn't close books on time.",
    solution:
      "We designed and built a real-time Boomi integration connecting Shopify to NetSuite — syncing orders, inventory adjustments, and refunds bidirectionally, with automated fulfilment status updates back to the storefront.",
    results: [
      "15 hours/week of manual data entry eliminated",
      "Order-to-fulfilment cycle reduced from 48h to 4h",
      "Stock accuracy improved from ~82% to 99.6%",
      "Finance close cycle shortened by 3 days",
    ],
    duration: "8 weeks",
    services: ["Integration Solutions"],
  },
  {
    tag: "Consultancy",
    industry: "Wholesale Distribution",
    title: "Rebuilding a wholesale distributor's NetSuite configuration after a failed go-live",
    challenge:
      "A £40m wholesaler had gone live on NetSuite 18 months earlier but was still running parallel processes in spreadsheets. The original implementation had missed critical pricing logic, landed cost setup, and reporting requirements.",
    solution:
      "We ran a full functional review, documented the gaps, and delivered a phased re-configuration covering advanced pricing, landed costs, custom saved searches, and a management reporting suite.",
    results: [
      "Spreadsheet-based parallel processes fully retired",
      "Landed cost accuracy improved by 100% (previously uncaptured)",
      "8 management reports automated, saving 2 days/month",
      "System adoption across the team increased significantly",
    ],
    duration: "12 weeks",
    services: ["Functional Consultancy", "User Training"],
  },
  {
    tag: "Support",
    industry: "Professional Services",
    title: "Ongoing support partnership for a 120-person management consultancy",
    challenge:
      "A management consultancy had an internal IT team but no NetSuite expertise. Minor changes took weeks to implement and frequent issues with project billing were creating client disputes.",
    solution:
      "We became their on-call NetSuite team under a managed support retainer — handling day-to-day issues, quarterly configuration reviews, and a major project-billing workflow rebuild.",
    results: [
      "Issue resolution time reduced from 2 weeks to same-day",
      "Project billing disputes dropped by 90%",
      "New starters onboarded with structured training programme",
      "£35k in over-billing identified and corrected in audit",
    ],
    duration: "Ongoing retainer",
    services: ["Post-Implementation Support", "Functional Consultancy"],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy-900 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
            Case Studies
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
            Real problems. Measurable results.
          </h1>
          <p className="text-white/60 text-xl max-w-2xl">
            Every engagement is different. Here are a few examples of what working with NS Nexus looks like in practice.
          </p>
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          {caseStudies.map((cs, i) => (
            <div
              key={i}
              className="rounded-2xl border border-gray-100 overflow-hidden hover:border-gold-500/20 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300"
            >
              {/* Card header */}
              <div className="bg-navy-900 p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="bg-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-widest rounded-full px-3 py-1">
                    {cs.tag}
                  </span>
                  <span className="text-white/40 text-xs">{cs.industry}</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white">{cs.title}</h2>
              </div>

              {/* Card body */}
              <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div>
                  <h4 className="text-navy-900 font-semibold text-xs uppercase tracking-widest mb-3 text-gold-600">
                    The Challenge
                  </h4>
                  <p className="text-navy-700/60 text-sm leading-relaxed">{cs.challenge}</p>
                </div>
                <div>
                  <h4 className="text-navy-900 font-semibold text-xs uppercase tracking-widest mb-3 text-gold-600">
                    Our Solution
                  </h4>
                  <p className="text-navy-700/60 text-sm leading-relaxed">{cs.solution}</p>
                </div>
                <div>
                  <h4 className="text-navy-900 font-semibold text-xs uppercase tracking-widest mb-3 text-gold-600">
                    Results
                  </h4>
                  <ul className="space-y-2">
                    {cs.results.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <div className="w-4 h-4 rounded-full bg-green-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-2.5 h-2.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-navy-700/70 text-sm">{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-3">
                    <div>
                      <div className="text-xs text-navy-900/40 uppercase tracking-wide">Duration</div>
                      <div className="text-sm font-medium text-navy-900">{cs.duration}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-navy-900/40 uppercase tracking-wide mb-1">Services</div>
                      <div className="flex flex-wrap gap-1">
                        {cs.services.map((s) => (
                          <span key={s} className="bg-navy-900/5 text-navy-700 text-xs px-2 py-0.5 rounded">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">See yourself in any of these?</h2>
          <p className="text-white/60 mb-8">
            Let&apos;s talk about your situation. A 30-minute call costs nothing and usually surfaces at least one quick win.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";

const services = [
  {
    id: "support",
    tag: "Ongoing",
    title: "Post-Implementation Support",
    tagline: "We keep your NetSuite running at its best — long after go-live.",
    description:
      "Most NetSuite problems surface months after implementation, when business needs change and the system starts resisting rather than enabling. Our support packages give you direct access to certified consultants who know your environment and fix issues fast.",
    features: [
      "Dedicated named consultant for your account",
      "SLA-backed response times (same-day for critical issues)",
      "Scheduled health checks and system reviews",
      "Configuration changes, workflow updates, and scripting",
      "Proactive version release reviews",
    ],
    deliverables: ["Support ticket portal", "Monthly reporting", "Quarterly business reviews"],
  },
  {
    id: "consultancy",
    tag: "Strategic",
    title: "Functional Consultancy",
    tagline: "Align NetSuite with how your business actually works.",
    description:
      "Whether you're scaling, restructuring, or simply getting more out of a system that was under-configured at go-live, our consultants map your processes to NetSuite capabilities — identifying gaps, recommending solutions, and implementing them to spec.",
    features: [
      "Process discovery and requirements mapping",
      "NetSuite configuration and customisation",
      "SuiteFlow workflow design and build",
      "Financial period management and reporting",
      "Multi-subsidiary and multi-currency setup",
    ],
    deliverables: ["Process documentation", "Configuration workbook", "UAT support"],
  },
  {
    id: "integrations",
    tag: "Technical",
    title: "Integration Solutions",
    tagline: "Connect NetSuite to the tools your business depends on.",
    description:
      "Disconnected systems kill efficiency. We design and build robust integrations between NetSuite and your wider tech stack — whether that's e-commerce platforms, CRM, 3PLs, or bespoke internal systems — using Boomi, Celigo, or native APIs.",
    features: [
      "Shopify ↔ NetSuite (orders, inventory, fulfilment)",
      "Salesforce / HubSpot CRM sync",
      "Amazon Seller Central integration",
      "EDI, JSON, XML, REST/SOAP API support",
      "Real-time and batch processing options",
    ],
    deliverables: ["Integration architecture diagram", "Error monitoring & alerting", "Runbook documentation"],
  },
  {
    id: "training",
    tag: "Enablement",
    title: "User Training",
    tagline: "Turn your team into confident NetSuite users.",
    description:
      "Poor adoption is the silent killer of ERP ROI. Our training programmes are built around your actual configuration — not generic demos — so your team learns the system they use every day. We cover everything from end-user basics to power-user skills.",
    features: [
      "Role-based training sessions (finance, ops, warehouse)",
      "Custom training materials for your configuration",
      "Live virtual or on-site delivery",
      "Recorded sessions for onboarding new starters",
      "Post-training knowledge assessments",
    ],
    deliverables: ["Training workbooks", "Recorded sessions", "Quick-reference guides"],
  },
];

const processSteps = [
  { step: "01", title: "Discovery", desc: "We map your processes, pain points, and goals in a structured workshop." },
  { step: "02", title: "Proposal", desc: "Fixed-scope statement of work with clear deliverables and timeline." },
  { step: "03", title: "Delivery", desc: "Sprint-based delivery with regular check-ins and demos." },
  { step: "04", title: "Handover", desc: "Full documentation, training, and a 30-day post-project support window." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-navy-900 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
            Our Services
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
            Everything your NetSuite needs to perform
          </h1>
          <p className="text-white/60 text-xl max-w-2xl">
            Four core service lines, one specialist team. We focus exclusively on NetSuite so you get depth, not breadth.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
          {services.map((svc, i) => (
            <div
              key={svc.id}
              id={svc.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                i % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="inline-flex items-center gap-2 bg-gold-500/10 text-gold-700 text-xs font-semibold uppercase tracking-widest rounded-full px-3 py-1 mb-4">
                  {svc.tag}
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-3">{svc.title}</h2>
                <p className="text-gold-600 font-medium mb-4">{svc.tagline}</p>
                <p className="text-navy-700/60 leading-relaxed mb-6">{svc.description}</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 text-sm"
                >
                  Discuss this service
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
              <div className={`space-y-5 ${i % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <h4 className="text-navy-900 font-semibold text-sm mb-4 uppercase tracking-wide">
                    What&apos;s included
                  </h4>
                  <ul className="space-y-3">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-gold-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-navy-700/80 text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-navy-900 rounded-2xl p-6">
                  <h4 className="text-white/60 font-semibold text-xs mb-3 uppercase tracking-wide">
                    Key deliverables
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {svc.deliverables.map((d) => (
                      <span key={d} className="bg-navy-800 text-gold-400 text-xs font-medium px-3 py-1.5 rounded-lg border border-navy-700">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-gray-50 py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3 block">
              How We Work
            </span>
            <h2 className="text-4xl font-bold text-navy-900">Our delivery process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="text-5xl font-bold text-gold-500/20 mb-3">{s.step}</div>
                <h3 className="text-navy-900 font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-navy-700/60 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Not sure which service you need?</h2>
          <p className="text-white/60 mb-8">
            Book a free 30-minute discovery call and we&apos;ll recommend the right approach for your situation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Book a Free Call
          </Link>
        </div>
      </section>
    </>
  );
}

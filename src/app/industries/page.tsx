import Link from "next/link";

const industries = [
  {
    name: "Retail & E-Commerce",
    icon: "🛍️",
    desc: "Multi-channel retail operations connecting NetSuite to Shopify, Amazon, and warehouse management systems. Real-time inventory visibility across all channels.",
    challenges: ["Multi-channel inventory sync", "Returns and refunds automation", "Demand forecasting", "Shopify / Amazon integration"],
  },
  {
    name: "Wholesale & Distribution",
    icon: "📦",
    desc: "Complex pricing matrices, EDI trading partner integrations, and landed cost tracking for distributors moving goods at scale.",
    challenges: ["EDI trading partner connections", "Tiered pricing management", "Landed cost allocation", "3PL integration"],
  },
  {
    name: "Manufacturing",
    icon: "⚙️",
    desc: "Bill of materials management, work order processing, and shop floor data capture integrated with NetSuite Manufacturing.",
    challenges: ["BOM and routing management", "Work order costing", "MRP configuration", "Quality control workflows"],
  },
  {
    name: "Professional Services",
    icon: "💼",
    desc: "Project-based billing, resource planning, and time & expense management for agencies, consultancies, and service businesses.",
    challenges: ["Project profitability tracking", "Resource utilisation reporting", "Time & expense capture", "Client billing automation"],
  },
  {
    name: "Food & Beverage",
    icon: "🍽️",
    desc: "Lot tracking, shelf-life management, and compliance workflows for food manufacturers and distributors.",
    challenges: ["Lot and serial number tracking", "Best-before date management", "Regulatory compliance", "Recipe and BOM management"],
  },
  {
    name: "Software & Technology",
    icon: "💻",
    desc: "Subscription billing, deferred revenue, and ASC 606 / IFRS 15 revenue recognition for SaaS and technology companies.",
    challenges: ["Subscription and recurring billing", "Deferred revenue schedules", "ASC 606 / IFRS 15 compliance", "Usage-based billing"],
  },
  {
    name: "Non-Profit & Charity",
    icon: "🤝",
    desc: "Fund accounting, grant management, and donor tracking for organisations that need clean financial reporting without complexity.",
    challenges: ["Fund accounting setup", "Grant reporting and tracking", "Budget management", "Restricted funds compliance"],
  },
  {
    name: "Healthcare & Life Sciences",
    icon: "🏥",
    desc: "Regulatory-aware configuration, audit trails, and procurement processes for medical device and life sciences companies.",
    challenges: ["Audit trail and traceability", "Regulatory reporting", "Procurement and vendor management", "Multi-entity consolidation"],
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy-900 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
            Industries
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
            Sector expertise that goes beyond the platform
          </h1>
          <p className="text-white/60 text-xl max-w-2xl">
            NetSuite works out of the box. Our clients need it to work for their industry — with all its quirks, regulations, and integration requirements.
          </p>
        </div>
      </section>

      {/* Industries grid */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.map((ind) => (
              <div
                key={ind.name}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-gold-500/30 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300 bg-white"
              >
                <div className="text-4xl mb-4">{ind.icon}</div>
                <h3 className="text-xl font-bold text-navy-900 mb-3">{ind.name}</h3>
                <p className="text-navy-700/60 text-sm leading-relaxed mb-5">{ind.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {ind.challenges.map((c) => (
                    <span
                      key={c}
                      className="bg-gray-50 border border-gray-100 text-navy-700/60 text-xs px-3 py-1 rounded-full group-hover:border-gold-500/20 transition-colors"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gray-50 py-20 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-navy-900 mb-4">
            Don&apos;t see your industry?
          </h2>
          <p className="text-navy-700/60 mb-8">
            We&apos;ve worked with businesses across many sectors. Get in touch and we&apos;ll tell you honestly whether we can help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Talk to an Expert
          </Link>
        </div>
      </section>
    </>
  );
}

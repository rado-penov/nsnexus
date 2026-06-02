import Link from "next/link";

const values = [
  {
    title: "Straight talking",
    desc: "We tell you what you need to hear, not what you want to hear. If something won't work, we say so early.",
  },
  {
    title: "Depth over breadth",
    desc: "We work exclusively with NetSuite. Not SAP, not Sage, not Dynamics. Deep expertise in one platform beats shallow knowledge in many.",
  },
  {
    title: "Outcomes over activity",
    desc: "We measure ourselves against your results — not hours logged or tickets closed.",
  },
  {
    title: "Transparent pricing",
    desc: "Fixed-scope projects with clear pricing. No open-ended retainers that balloon. No surprise invoices.",
  },
];

const certifications = [
  "NetSuite SuiteFoundation",
  "NetSuite ERP Consultant",
  "NetSuite SuiteCloud Developer",
  "NetSuite Financial User",
  "Boomi Associate Developer",
  "Celigo Certified Integrator",
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy-900 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
            About NS Nexus
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
            A NetSuite team built differently
          </h1>
          <p className="text-white/60 text-xl max-w-2xl">
            We started NS Nexus because we saw too many businesses stuck with a system that was never properly configured for them — and a market full of expensive generalists who didn&apos;t have the depth to fix it.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-bold text-navy-900 mb-6">Our story</h2>
              <div className="space-y-4 text-navy-700/70 leading-relaxed">
                <p>
                  NS Nexus was founded in London with a simple mission: give growing businesses access to the kind of NetSuite expertise that was previously only available to enterprise clients with large consulting budgets.
                </p>
                <p>
                  Our team has spent years inside NetSuite implementations — not just advising on them. We&apos;ve seen what works, what doesn&apos;t, and where implementations fail. That experience shapes everything we do.
                </p>
                <p>
                  Today we work with businesses across the UK and internationally, from fast-growing e-commerce brands to established wholesale distributors, professional services firms, and manufacturers.
                </p>
                <p>
                  We&apos;re a small team by design. It keeps us focused, keeps our standards high, and means the senior people who sell the work are the same people who deliver it.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-navy-900 rounded-2xl p-8">
                <h3 className="text-white font-semibold mb-5">Our certifications</h3>
                <div className="grid grid-cols-1 gap-3">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-gold-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white/70 text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="text-navy-900/40 text-xs uppercase tracking-widest mb-3">Registered office</div>
                <address className="not-italic text-navy-900/70 text-sm leading-relaxed">
                  NS Nexus Limited<br />
                  601 Britannia House<br />
                  11 Glenthorne Road<br />
                  London, W6 0LH<br />
                  <span className="mt-2 block text-navy-900/40">Company Reg No: 15799139</span>
                </address>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3 block">
              How We Work
            </span>
            <h2 className="text-4xl font-bold text-navy-900">What we believe in</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4">
                  <div className="w-3 h-3 rounded-full bg-gold-500" />
                </div>
                <h3 className="text-navy-900 font-bold text-xl mb-3">{v.title}</h3>
                <p className="text-navy-700/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to work together?</h2>
          <p className="text-white/60 mb-8">
            Start with a free discovery call. No pressure, no pitch deck — just an honest conversation about your NetSuite.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}

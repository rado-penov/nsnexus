import Link from "next/link";

const stats = [
  { value: "50+", label: "Implementations Delivered" },
  { value: "98%", label: "Client Retention Rate" },
  { value: "10+", label: "Years Combined Experience" },
  { value: "24h", label: "Support Response Time" },
];

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Post-Implementation Support",
    desc: "Ongoing expert support ensuring your NetSuite environment evolves with your business — from configuration tweaks to complex workflow changes.",
    href: "/services#support",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Functional Consultancy",
    desc: "Strategic guidance to optimise NetSuite for your specific processes — finance, supply chain, order management, and more.",
    href: "/services#consultancy",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Integration Solutions",
    desc: "Seamless connections between NetSuite and Shopify, Salesforce, Amazon, HubSpot, and more — powered by Boomi and Celigo.",
    href: "/services#integrations",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "User Training",
    desc: "Tailored training programmes that drive adoption, reduce errors, and empower your team to get the most from NetSuite.",
    href: "/services#training",
  },
];

const integrations = ["Shopify", "Salesforce", "Amazon", "HubSpot", "Boomi", "Celigo"];

const testimonials = [
  {
    quote:
      "NS Nexus transformed our NetSuite setup. We went from a system we were fighting against to one that genuinely works for our business.",
    name: "Operations Director",
    company: "UK Wholesale Distributor",
  },
  {
    quote:
      "The integration between NetSuite and Shopify they built for us eliminated hours of manual data entry every week. Exceptional work.",
    name: "Head of E-Commerce",
    company: "London Retail Brand",
  },
  {
    quote:
      "Responsive, knowledgeable, and they speak plain English — not consultant jargon. Exactly what we needed.",
    name: "Finance Director",
    company: "Professional Services Firm",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/6 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
              <span className="text-gold-400 text-sm font-medium">
                NetSuite Certified Experts · London
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
              Maximise Your{" "}
              <span className="text-gold-500">NetSuite</span>{" "}
              Investment
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-10 max-w-2xl">
              Expert post-implementation support, functional consultancy, and integration
              solutions for businesses that need more from their ERP — without the big-firm overhead.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-gold-500/25 hover:-translate-y-0.5 text-base"
              >
                Book a Free Consultation
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-base"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-navy-950 border-y border-navy-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-navy-800">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:px-8">
                <div className="text-4xl font-bold text-gold-500 mb-1">{stat.value}</div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3 block">
              What We Do
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
              End-to-end NetSuite expertise
            </h2>
            <p className="text-navy-700/60 text-lg max-w-2xl mx-auto">
              From day-one post-go-live support to complex multi-system integrations,
              we cover every layer of your NetSuite environment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => (
              <Link
                key={svc.title}
                href={svc.href}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-gold-500/30 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300 bg-white"
              >
                <div className="w-14 h-14 rounded-xl bg-navy-900 text-gold-500 flex items-center justify-center mb-5 group-hover:bg-gold-500 group-hover:text-navy-900 transition-all duration-300">
                  {svc.icon}
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-3">{svc.title}</h3>
                <p className="text-navy-700/60 leading-relaxed text-sm">{svc.desc}</p>
                <div className="mt-5 flex items-center gap-2 text-gold-600 text-sm font-medium">
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-navy-900 font-semibold hover:text-gold-600 transition-colors"
            >
              View all services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="bg-gray-50 py-16 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-navy-900/40 text-sm font-medium uppercase tracking-widest mb-8">
            Platforms we integrate with
          </p>
          <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
            {integrations.map((name) => (
              <div
                key={name}
                className="px-6 py-3 bg-white rounded-xl border border-gray-100 text-navy-900/50 font-semibold text-sm hover:border-gold-500/40 hover:text-navy-900 transition-all duration-200"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why NS Nexus */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold-600 text-sm font-semibold uppercase tracking-widest mb-3 block">
                Why Choose Us
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-navy-900 mb-6 leading-tight">
                The NetSuite experts who speak your language
              </h2>
              <p className="text-navy-700/60 leading-relaxed mb-8">
                We work exclusively with NetSuite — which means no generalist consultants learning
                on your dime. Every recommendation we make is grounded in real implementation
                experience across retail, wholesale, manufacturing, and professional services.
              </p>
              <ul className="space-y-4">
                {[
                  "NetSuite certified professionals on every engagement",
                  "Fixed-scope projects with transparent, predictable pricing",
                  "Dedicated account management — one point of contact",
                  "UK-based team with deep knowledge of local compliance",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-navy-700/80 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                >
                  Meet the team
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-navy-900 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gold-500/10 rounded-full blur-2xl" />
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Industries Served", value: "8+" },
                    { label: "Integrations Built", value: "100+" },
                    { label: "Countries", value: "3" },
                    { label: "Avg. ROI Timeline", value: "6mo" },
                  ].map((item) => (
                    <div key={item.label} className="bg-navy-800/60 rounded-xl p-5 border border-navy-700/50">
                      <div className="text-3xl font-bold text-gold-500 mb-1">{item.value}</div>
                      <div className="text-white/50 text-xs">{item.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 bg-navy-800/60 rounded-xl p-5 border border-navy-700/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white/50 text-xs">NetSuite Certified Professionals</span>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    &ldquo;Our team holds active NetSuite certifications across SuiteFoundation,
                    ERP Consultant, and SuiteCloud Developer tracks.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-navy-900 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
              Client Stories
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white">What our clients say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-navy-800/50 border border-navy-700/50 rounded-2xl p-8 hover:border-gold-500/30 transition-colors duration-300"
              >
                <svg className="w-8 h-8 text-gold-500/40 mb-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-white/80 leading-relaxed mb-6 text-sm">{t.quote}</p>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-gold-500/70 text-xs mt-0.5">{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-br from-gold-500 to-gold-600 py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Ready to get more from NetSuite?
          </h2>
          <p className="text-navy-900/70 text-lg mb-8">
            Book a free 30-minute discovery call. No commitment, no sales pitch — just straight
            answers from a NetSuite expert.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Book Free Consultation
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-navy-900 font-semibold px-8 py-4 rounded-xl transition-all duration-200"
            >
              See Our Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";

const contactReasons = [
  "Post-Implementation Support",
  "Functional Consultancy",
  "Integration Solutions",
  "User Training",
  "Not sure yet",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    reason: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Replace YOUR_FORMSPREE_ID with the ID from formspree.io/forms after creating a free form
    const res = await fetch("https://formspree.io/f/YOUR_FORMSPREE_ID", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) setSubmitted(true);
  };

  return (
    <>
      {/* Header */}
      <section className="bg-navy-900 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4 block">
            Contact Us
          </span>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight">
            Let&apos;s talk about your NetSuite
          </h1>
          <p className="text-white/60 text-xl max-w-2xl">
            Fill in the form and we&apos;ll be in touch within one business day. Or if you prefer, book a time directly in our calendar.
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h3 className="text-navy-900 font-semibold mb-4">Get in touch</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-navy-900/5 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-navy-900/40 mb-0.5">Email</div>
                      <a href="mailto:info@nsnexus.co.uk" className="text-sm text-navy-700 hover:text-gold-600 transition-colors">
                        info@nsnexus.co.uk
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-navy-900/5 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-navy-900/40 mb-0.5">Office</div>
                      <address className="not-italic text-sm text-navy-700 leading-relaxed">
                        601 Britannia House<br />
                        11 Glenthorne Road<br />
                        London, W6 0LH
                      </address>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-navy-900/5 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-navy-900/40 mb-0.5">Response time</div>
                      <div className="text-sm text-navy-700">Within 1 business day</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-navy-900 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-3">Free discovery call</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  30 minutes. No pitch. Just a straightforward conversation about your NetSuite — what&apos;s working, what isn&apos;t, and whether we can help.
                </p>
                <a
                  href="https://calendly.com/nsnexus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm w-full justify-center"
                >
                  Book a time in Calendly
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center max-w-md">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-navy-900 mb-3">Message received</h3>
                    <p className="text-navy-700/60">
                      Thanks for reaching out. We&apos;ll be in touch within one business day.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-1.5">
                        Full name <span className="text-gold-600">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Smith"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 placeholder-navy-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-1.5">
                        Work email <span className="text-gold-600">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 placeholder-navy-900/30"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-1.5">Company</label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Acme Ltd"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 placeholder-navy-900/30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-1.5">Phone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+44 (0) 20 ..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 placeholder-navy-900/30"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-1.5">
                      What can we help with? <span className="text-gold-600">*</span>
                    </label>
                    <select
                      required
                      value={form.reason}
                      onChange={(e) => setForm({ ...form, reason: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 bg-white"
                    >
                      <option value="" disabled>Select a service area...</option>
                      {contactReasons.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-1.5">
                      Tell us about your situation <span className="text-gold-600">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe what you're trying to achieve or the problem you're running into..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 placeholder-navy-900/30 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-navy-900 hover:bg-navy-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl text-sm"
                  >
                    Send Message
                  </button>
                  <p className="text-navy-900/40 text-xs text-center">
                    We respond to all enquiries within one business day. Your information is kept confidential.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

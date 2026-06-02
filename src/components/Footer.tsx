import Link from "next/link";
import Image from "next/image";

const services = [
  { href: "/services#support", label: "Post-Implementation Support" },
  { href: "/services#consultancy", label: "Functional Consultancy" },
  { href: "/services#integrations", label: "Integration Solutions" },
  { href: "/services#training", label: "User Training" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/cookie-policy", label: "Cookie Policy" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <div className="relative w-36 h-9">
                <Image
                  src="/logo.png"
                  alt="NS Nexus"
                  fill
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Expert NetSuite consulting, post-implementation support, and integration solutions for growing businesses.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-navy-800 hover:bg-gold-500 hover:text-navy-900 flex items-center justify-center text-white/70 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-white/60 hover:text-gold-400 text-sm transition-colors duration-200"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="text-white/60 hover:text-gold-400 text-sm transition-colors duration-200"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Get In Touch
            </h4>
            <address className="not-italic text-white/60 text-sm space-y-2.5">
              <p className="leading-relaxed">
                601 Britannia House<br />
                11 Glenthorne Road<br />
                London, W6 0LH
              </p>
              <a
                href="mailto:info@nsnexus.co.uk"
                className="block hover:text-gold-400 transition-colors"
              >
                info@nsnexus.co.uk
              </a>
            </address>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-block bg-gold-500 hover:bg-gold-400 text-navy-900 text-xs font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
              >
                Book a Free Consultation
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-navy-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} NS Nexus Limited. Company Reg No: 15799139. All rights reserved.
          </p>
          <div className="flex gap-5">
            {legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-white/40 hover:text-white/70 text-xs transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

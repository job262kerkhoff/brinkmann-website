import Link from "next/link";
import { BUSINESS, NAV_LINKS, HOURS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#0d0a07] border-t border-[#c9a84c]/20">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Col 1 — Brand */}
          <div>
            <p className="font-[var(--font-playfair)] text-[#c9a84c] text-xl font-semibold mb-2">
              {BUSINESS.name}
            </p>
            <p className="text-[#9e9282] text-sm mb-4 italic">{BUSINESS.tagline}</p>
            <p className="text-[#9e9282] text-sm leading-relaxed">
              {BUSINESS.address}
            </p>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <p className="text-[#c9a84c] text-xs uppercase tracking-[0.2em] font-medium mb-5 font-[var(--font-inter)]">
              Navigatie
            </p>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#9e9282] hover:text-[#f5f0e8] text-sm transition-colors duration-200 font-[var(--font-inter)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3 — Contact + Social */}
          <div>
            <p className="text-[#c9a84c] text-xs uppercase tracking-[0.2em] font-medium mb-5 font-[var(--font-inter)]">
              Contact
            </p>
            <div className="flex flex-col gap-2 mb-6">
              <a
                href={BUSINESS.phoneHref}
                className="text-[#9e9282] hover:text-[#f5f0e8] text-sm transition-colors duration-200"
              >
                {BUSINESS.phone}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-[#9e9282] hover:text-[#f5f0e8] text-sm transition-colors duration-200"
              >
                {BUSINESS.email}
              </a>
            </div>
            <div className="mb-6">
              <p className="text-[#c9a84c] text-xs uppercase tracking-[0.2em] font-medium mb-3 font-[var(--font-inter)]">
                Openingstijden
              </p>
              {HOURS.map((h) => (
                <div key={h.days} className="flex justify-between text-sm mb-1">
                  <span className="text-[#9e9282]">{h.days}</span>
                  <span className="text-[#f5f0e8] ml-4">{h.time}</span>
                </div>
              ))}
            </div>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#9e9282] hover:text-[#c9a84c] transition-colors duration-200"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[#9e9282] hover:text-[#c9a84c] transition-colors duration-200"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2e2620]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[#9e9282] text-xs font-[var(--font-inter)]">
            © 2025 Grand Café Brinkmann · Grote Markt 13, Haarlem
          </p>
          <p className="text-[#9e9282] text-xs font-[var(--font-inter)]">
            KvK: 34078445
          </p>
        </div>
      </div>
    </footer>
  );
}

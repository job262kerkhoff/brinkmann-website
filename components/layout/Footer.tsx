import Link from "next/link";
import { BUSINESS, GOOGLE_MAPS_URL, HOURS, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#c9a84c]/20 bg-[#0d0a07]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 font-[var(--font-inter)] text-xs font-medium uppercase tracking-[0.26em] text-[#c9a84c]">
            Grand Café Brinkmann
          </p>
          <p className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f5f0e8] md:text-4xl">
            Een vaste tafel aan de Grote Markt, van ochtendkoffie tot laatste
            borrel.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-[#2e2620] pt-12 md:grid-cols-[1.1fr_0.8fr_1.1fr]">
          <div>
            <p className="mb-3 font-[var(--font-playfair)] text-xl font-semibold text-[#c9a84c]">
              {BUSINESS.name}
            </p>
            <p className="mb-5 max-w-xs text-sm italic leading-relaxed text-[#9e9282]">
              {BUSINESS.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#9e9282]">
              {BUSINESS.address}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-[#c9a84c]/70 px-5 py-3 font-[var(--font-inter)] text-sm font-medium tracking-wide text-[#c9a84c] transition-colors duration-300 hover:bg-[#c9a84c] hover:text-[#120e0a]"
              >
                Route
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center border border-[#2e2620] px-5 py-3 font-[var(--font-inter)] text-sm font-medium tracking-wide text-[#f5f0e8] transition-colors duration-300 hover:border-[#c9a84c]/70 hover:text-[#c9a84c]"
              >
                Bel ons
              </a>
            </div>
          </div>

          <div>
            <p className="mb-5 font-[var(--font-inter)] text-xs font-medium uppercase tracking-[0.2em] text-[#c9a84c]">
              Navigatie
            </p>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-[var(--font-inter)] text-sm text-[#9e9282] transition-colors duration-200 hover:text-[#f5f0e8]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-5 font-[var(--font-inter)] text-xs font-medium uppercase tracking-[0.2em] text-[#c9a84c]">
              Contact & tijden
            </p>
            <div className="mb-7 flex flex-col gap-2">
              <a
                href={BUSINESS.phoneHref}
                className="text-sm text-[#9e9282] transition-colors duration-200 hover:text-[#f5f0e8]"
              >
                {BUSINESS.phone}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-sm text-[#9e9282] transition-colors duration-200 hover:text-[#f5f0e8]"
              >
                {BUSINESS.email}
              </a>
            </div>

            <div className="space-y-2">
              {HOURS.map((h) => (
                <div
                  key={h.days}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 text-sm"
                >
                  <span className="text-[#9e9282]">{h.days}</span>
                  <span className="text-right font-medium text-[#f5f0e8] tabular-nums">
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2e2620]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 sm:flex-row">
          <p className="font-[var(--font-inter)] text-xs text-[#9e9282]">
            © {year} Grand Café Brinkmann · Grote Markt 13, Haarlem
          </p>
          <p className="font-[var(--font-inter)] text-xs text-[#9e9282]">
            KvK: 34078445
          </p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pagina niet gevonden | Grand Café Brinkmann",
  description: "De pagina die u zoekt bestaat niet. Ga terug naar de homepage van Grand Café Brinkmann.",
};

export default function NotFound() {
  return (
    <section className="min-h-screen bg-[#120e0a] flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        {/* Decorative rule */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-12 bg-[#c9a84c]/40" />
          <div className="w-1 h-1 bg-[#c9a84c] rounded-full" />
          <div className="h-px w-12 bg-[#c9a84c]/40" />
        </div>

        <p className="text-[#c9a84c] uppercase tracking-[0.3em] text-xs font-medium mb-5 font-[var(--font-inter)]">
          Fout 404
        </p>

        <h1 className="font-[var(--font-playfair)] text-4xl md:text-5xl text-[#f5f0e8] leading-tight mb-6">
          Pagina niet gevonden
        </h1>

        <p className="text-[#9e9282] text-base font-[var(--font-inter)] font-light leading-relaxed mb-10">
          De pagina die u zoekt bestaat niet of is verplaatst. Ga terug naar de
          homepage of neem contact met ons op.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-[#c9a84c] hover:bg-[#e8c96a] text-[#120e0a] font-[var(--font-inter)] font-semibold text-sm tracking-wide px-8 py-3.5 rounded-sm transition-all duration-200"
          >
            Terug naar home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-transparent border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#120e0a] font-[var(--font-inter)] font-medium text-sm tracking-wide px-8 py-3.5 rounded-sm transition-all duration-200"
          >
            Contact
          </Link>
        </div>

        {/* Bottom rule */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <div className="h-px w-12 bg-[#2e2620]" />
          <p className="text-[#9e9282] text-xs font-[var(--font-inter)]">
            Grand Café Brinkmann · Grote Markt 13, Haarlem
          </p>
          <div className="h-px w-12 bg-[#2e2620]" />
        </div>
      </div>
    </section>
  );
}

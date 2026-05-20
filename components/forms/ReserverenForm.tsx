"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BUSINESS } from "@/lib/constants";

type Status = "idle" | "loading" | "success" | "error";

const tijden = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

const inputClass =
  "w-full bg-[#1c1610]/92 border border-[#2e2620] text-[#f5f0e8] rounded-sm px-4 py-3 text-sm font-[var(--font-inter)] outline-none transition-all duration-500 placeholder:text-[#9e9282]/45 hover:border-[#c9a84c]/28 focus:border-[#c9a84c]/70 focus:bg-[#211911] focus:ring-1 focus:ring-[#c9a84c]/55 focus:shadow-[0_0_0_4px_rgba(201,168,76,0.055)] disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "block text-[#9e9282] text-xs uppercase tracking-[0.15em] font-medium mb-2 font-[var(--font-inter)]";

const submitClass =
  "relative w-full overflow-hidden bg-[#c9a84c] text-[#120e0a] font-[var(--font-inter)] font-semibold text-sm tracking-wide py-4 px-8 rounded-sm transition-all duration-500 cursor-pointer shadow-[0_14px_40px_rgba(201,168,76,0.12)] before:absolute before:inset-0 before:-translate-x-full before:bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.24),transparent)] before:transition-transform before:duration-700 hover:bg-[#e8c96a] hover:shadow-[0_18px_54px_rgba(201,168,76,0.2)] hover:before:translate-x-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8c96a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#120e0a] disabled:cursor-not-allowed disabled:opacity-60";

export default function ReserverenForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [guestCount, setGuestCount] = useState("");
  const today = useMemo(() => {
    const localDate = new Date();
    localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());
    return localDate.toISOString().split("T")[0];
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!formId) {
      setStatus("error");
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-[#1c1610] border border-[#c9a84c]/30 rounded-sm p-8 text-center">
        <div className="w-10 h-px bg-[#c9a84c] mx-auto mb-6" />
        <p className="font-[var(--font-playfair)] text-xl text-[#f5f0e8] mb-3">
          Reserveringsverzoek ontvangen
        </p>
        <p className="text-[#9e9282] text-sm font-[var(--font-inter)] leading-relaxed">
          Bedankt voor uw verzoek. Wij nemen binnen 24 uur contact met u op ter
          bevestiging. Gaat het om vandaag of wilt u iets wijzigen? Bel ons dan
          direct op{" "}
          <a
            href={BUSINESS.phoneHref}
            className="text-[#c9a84c] hover:text-[#e8c96a] transition-colors duration-200"
          >
            {BUSINESS.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="_subject" value="Reserveringsverzoek via website" />
      <input type="hidden" name="formulier" value="reserveren" />
      <input type="hidden" name="bron" value="website reserveren pagina" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="res-naam" className={labelClass}>
            Naam
          </label>
          <input
            id="res-naam"
            type="text"
            name="naam"
            required
            className={inputClass}
            placeholder="Uw naam"
            autoComplete="name"
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="res-email" className={labelClass}>
            E-mailadres
          </label>
          <input
            id="res-email"
            type="email"
            name="email"
            required
            className={inputClass}
            placeholder="uw@email.nl"
            autoComplete="email"
            disabled={status === "loading"}
          />
        </div>
      </div>

      <div>
        <label htmlFor="res-telefoon" className={labelClass}>
          Telefoonnummer
        </label>
        <input
          id="res-telefoon"
          type="tel"
          name="telefoon"
          required
          className={inputClass}
          placeholder="06 00 00 00 00"
          autoComplete="tel"
          disabled={status === "loading"}
        />
        <p className="mt-2 text-[#9e9282] text-xs font-[var(--font-inter)] leading-relaxed">
          Zo kunnen we uw reservering sneller bevestigen of afstemmen.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="res-datum" className={labelClass}>
            Datum
          </label>
          <input
            id="res-datum"
            type="date"
            name="datum"
            required
            min={today}
            className={inputClass}
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="res-tijd" className={labelClass}>
            Tijd
          </label>
          <select
            id="res-tijd"
            name="tijd"
            required
            className={inputClass}
            disabled={status === "loading"}
          >
            <option value="">Kies een tijd</option>
            {tijden.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="res-gasten" className={labelClass}>
          Aantal gasten
        </label>
        <select
          id="res-gasten"
          name="gasten"
          required
          value={guestCount}
          onChange={(e) => setGuestCount(e.target.value)}
          className={inputClass}
          disabled={status === "loading"}
        >
          <option value="">Kies een aantal</option>
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "gast" : "gasten"}
            </option>
          ))}
          <option value="10+">10+ gasten</option>
        </select>
        {guestCount === "10+" && (
          <div className="mt-3 border border-[#c9a84c]/30 bg-[#1c1610] px-4 py-3">
            <p className="text-[#f5f0e8] text-sm font-[var(--font-inter)] font-medium mb-1">
              Grotere groep of besloten moment?
            </p>
            <p className="text-[#9e9282] text-xs font-[var(--font-inter)] leading-relaxed">
              Voor 10+ gasten stemmen we beschikbaarheid en opstelling graag
              persoonlijk af.{" "}
              <Link
                href="/zaalverhuur"
                className="text-[#c9a84c] hover:text-[#e8c96a] transition-colors duration-200"
              >
                Bekijk zaalverhuur
              </Link>{" "}
              of bel ons direct.
            </p>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="res-wensen" className={labelClass}>
          Wensen of gelegenheid
        </label>
        <textarea
          id="res-wensen"
          name="wensen"
          rows={4}
          className={`${inputClass} resize-none`}
          placeholder="Allergieën, verjaardag, voorkeur voor terras..."
          disabled={status === "loading"}
        />
      </div>

      {status === "error" && (
        <p className="text-red-400 text-sm font-[var(--font-inter)] text-center">
          Er ging iets mis. Probeer het opnieuw, bel ons direct op{" "}
          <a href={BUSINESS.phoneHref} className="underline">
            {BUSINESS.phone}
          </a>{" "}
          of mail naar{" "}
          <a href={`mailto:${BUSINESS.email}`} className="underline">
            {BUSINESS.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className={submitClass}
      >
        <span className="relative z-10">
          {status === "loading" ? "Verzenden..." : "Verstuur reserveringsverzoek"}
        </span>
      </button>

      <p className="text-[#9e9282] text-xs font-[var(--font-inter)] text-center leading-relaxed pt-2">
        Uw reservering is definitief na onze bevestiging. Voor vandaag, 10+
        gasten of wijzigingen kunt u ons ook direct bellen.
      </p>
    </form>
  );
}

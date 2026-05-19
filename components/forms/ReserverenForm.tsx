"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/constants";

type Status = "idle" | "loading" | "success" | "error";

const tijden = [
  "12:00", "12:30", "13:00", "13:30",
  "17:00", "17:30", "18:00", "18:30",
  "19:00", "19:30", "20:00", "20:30",
  "21:00", "21:30",
];

const inputClass =
  "w-full bg-[#1c1610] border border-[#2e2620] text-[#f5f0e8] rounded-sm px-4 py-3 text-sm font-[var(--font-inter)] focus:outline-none focus:ring-1 focus:ring-[#c9a84c] transition-all placeholder:text-[#9e9282]/50";

const labelClass =
  "block text-[#9e9282] text-xs uppercase tracking-[0.15em] font-medium mb-2 font-[var(--font-inter)]";

export default function ReserverenForm() {
  const [status, setStatus] = useState<Status>("idle");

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
          bevestiging. U kunt ons ook direct bereiken op{" "}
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
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="res-naam" className={labelClass}>Naam</label>
          <input
            id="res-naam"
            type="text"
            name="naam"
            required
            className={inputClass}
            placeholder="Uw naam"
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="res-email" className={labelClass}>E-mailadres</label>
          <input
            id="res-email"
            type="email"
            name="email"
            required
            className={inputClass}
            placeholder="uw@email.nl"
            disabled={status === "loading"}
          />
        </div>
      </div>

      <div>
        <label htmlFor="res-telefoon" className={labelClass}>Telefoonnummer</label>
        <input
          id="res-telefoon"
          type="tel"
          name="telefoon"
          className={inputClass}
          placeholder="06 00 00 00 00"
          disabled={status === "loading"}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="res-datum" className={labelClass}>Datum</label>
          <input
            id="res-datum"
            type="date"
            name="datum"
            required
            className={inputClass}
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="res-tijd" className={labelClass}>Tijd</label>
          <select
            id="res-tijd"
            name="tijd"
            required
            className={inputClass}
            disabled={status === "loading"}
          >
            <option value="">Kies een tijd</option>
            {tijden.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="res-gasten" className={labelClass}>Aantal gasten</label>
        <select
          id="res-gasten"
          name="gasten"
          required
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
      </div>

      <div>
        <label htmlFor="res-wensen" className={labelClass}>Speciale wensen</label>
        <textarea
          id="res-wensen"
          name="wensen"
          rows={4}
          className={`${inputClass} resize-none`}
          placeholder="Allergieën, speciale gelegenheden, voorkeur voor terras..."
          disabled={status === "loading"}
        />
      </div>

      {status === "error" && (
        <p className="text-red-400 text-sm font-[var(--font-inter)] text-center">
          Er ging iets mis. Probeer het opnieuw of bel ons direct op{" "}
          <a href={BUSINESS.phoneHref} className="underline">
            {BUSINESS.phone}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-[#c9a84c] hover:bg-[#e8c96a] disabled:opacity-60 disabled:cursor-not-allowed text-[#120e0a] font-[var(--font-inter)] font-semibold text-sm tracking-wide py-4 px-8 rounded-sm transition-all duration-200 cursor-pointer"
      >
        {status === "loading" ? "Verzenden…" : "Stuur reserveringsverzoek"}
      </button>

      <p className="text-[#9e9282] text-xs font-[var(--font-inter)] text-center leading-relaxed pt-2">
        U ontvangt binnen 24 uur een bevestiging. Voor grote groepen of
        last-minute reserveringen kunt u ons ook direct bellen.
      </p>
    </form>
  );
}

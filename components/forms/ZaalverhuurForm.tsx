"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/constants";

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full bg-[#1c1610]/92 border border-[#2e2620] text-[#f5f0e8] rounded-sm px-4 py-3 text-sm font-[var(--font-inter)] outline-none transition-all duration-500 placeholder:text-[#9e9282]/45 hover:border-[#c9a84c]/28 focus:border-[#c9a84c]/70 focus:bg-[#211911] focus:ring-1 focus:ring-[#c9a84c]/55 focus:shadow-[0_0_0_4px_rgba(201,168,76,0.055)] disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "block text-[#9e9282] text-xs uppercase tracking-[0.15em] font-medium mb-2 font-[var(--font-inter)]";

const submitClass =
  "relative w-full overflow-hidden bg-[#c9a84c] text-[#120e0a] font-[var(--font-inter)] font-semibold text-sm tracking-wide py-4 px-8 rounded-sm transition-all duration-500 cursor-pointer shadow-[0_14px_40px_rgba(201,168,76,0.12)] before:absolute before:inset-0 before:-translate-x-full before:bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.24),transparent)] before:transition-transform before:duration-700 hover:bg-[#e8c96a] hover:shadow-[0_18px_54px_rgba(201,168,76,0.2)] hover:before:translate-x-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8c96a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#120e0a] disabled:cursor-not-allowed disabled:opacity-60";

export default function ZaalverhuurForm() {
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
          Aanvraag ontvangen
        </p>
        <p className="text-[#9e9282] text-sm font-[var(--font-inter)] leading-relaxed">
          Bedankt voor uw interesse. Wij nemen zo snel mogelijk contact met u op
          om de mogelijkheden te bespreken. U kunt ons ook direct bereiken op{" "}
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
          <label htmlFor="zaal-naam" className={labelClass}>Naam</label>
          <input
            id="zaal-naam"
            type="text"
            name="naam"
            required
            className={inputClass}
            placeholder="Uw naam"
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="zaal-email" className={labelClass}>E-mailadres</label>
          <input
            id="zaal-email"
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
        <label htmlFor="zaal-telefoon" className={labelClass}>Telefoonnummer</label>
        <input
          id="zaal-telefoon"
          type="tel"
          name="telefoon"
          className={inputClass}
          placeholder="06 00 00 00 00"
          disabled={status === "loading"}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="zaal-datum" className={labelClass}>Datum evenement</label>
          <input
            id="zaal-datum"
            type="date"
            name="datum"
            className={inputClass}
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="zaal-personen" className={labelClass}>Aantal personen</label>
          <input
            id="zaal-personen"
            type="number"
            name="personen"
            min="1"
            max="40"
            className={inputClass}
            placeholder="Bijv. 20"
            disabled={status === "loading"}
          />
        </div>
      </div>

      <div>
        <label htmlFor="zaal-type" className={labelClass}>Type evenement</label>
        <select
          id="zaal-type"
          name="type"
          className={inputClass}
          disabled={status === "loading"}
        >
          <option value="">Kies een type</option>
          <option value="Verjaardag">Verjaardag</option>
          <option value="Zakelijk">Zakelijk</option>
          <option value="Vergadering">Vergadering</option>
          <option value="Diner">Diner</option>
          <option value="Anders">Anders</option>
        </select>
      </div>

      <div>
        <label htmlFor="zaal-bericht" className={labelClass}>Bericht</label>
        <textarea
          id="zaal-bericht"
          name="bericht"
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Vertel ons meer over uw evenement, wensen of vragen..."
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
        className={submitClass}
      >
        <span className="relative z-10">
          {status === "loading" ? "Verzenden..." : "Aanvraag versturen"}
        </span>
      </button>
    </form>
  );
}

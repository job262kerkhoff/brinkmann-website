"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/constants";

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full bg-[#1c1610]/92 border border-[#2e2620] text-[#f5f0e8] rounded-sm px-4 py-3 text-sm font-[var(--font-inter)] outline-none transition-all duration-500 placeholder:text-[#9e9282]/45 hover:border-[#c9a84c]/28 focus:border-[#c9a84c]/70 focus:bg-[#211911] focus:ring-1 focus:ring-[#c9a84c]/55 focus:shadow-[0_0_0_4px_rgba(201,168,76,0.055)] disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "block text-[#9e9282] text-xs uppercase tracking-[0.15em] font-medium mb-2 font-[var(--font-inter)]";

const submitClass =
  "relative w-full overflow-hidden bg-[#c9a84c] text-[#120e0a] font-[var(--font-inter)] font-semibold text-sm tracking-wide py-3.5 px-8 rounded-sm transition-all duration-500 cursor-pointer shadow-[0_14px_40px_rgba(201,168,76,0.12)] before:absolute before:inset-0 before:-translate-x-full before:bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.24),transparent)] before:transition-transform before:duration-700 hover:bg-[#e8c96a] hover:shadow-[0_18px_54px_rgba(201,168,76,0.2)] hover:before:translate-x-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8c96a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#120e0a] disabled:cursor-not-allowed disabled:opacity-60";

export default function ContactForm() {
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
      <div className="bg-[#1c1610] border border-[#c9a84c]/30 rounded-sm p-6 text-center">
        <div className="w-10 h-px bg-[#c9a84c] mx-auto mb-5" />
        <p className="font-[var(--font-playfair)] text-lg text-[#f5f0e8] mb-2">
          Bericht verzonden
        </p>
        <p className="text-[#9e9282] text-sm font-[var(--font-inter)] leading-relaxed">
          Bedankt voor uw bericht. Wij reageren zo spoedig mogelijk.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="contact-naam" className={labelClass}>Naam</label>
        <input
          id="contact-naam"
          type="text"
          name="naam"
          required
          className={inputClass}
          placeholder="Uw naam"
          disabled={status === "loading"}
        />
      </div>
      <div>
        <label htmlFor="contact-email" className={labelClass}>E-mail</label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          className={inputClass}
          placeholder="uw@email.nl"
          disabled={status === "loading"}
        />
      </div>
      <div>
        <label htmlFor="contact-bericht" className={labelClass}>Bericht</label>
        <textarea
          id="contact-bericht"
          name="bericht"
          rows={5}
          required
          className={`${inputClass} resize-none`}
          placeholder="Uw bericht..."
          disabled={status === "loading"}
        />
      </div>

      {status === "error" && (
        <p className="text-red-400 text-sm font-[var(--font-inter)] text-center">
          Er ging iets mis. Probeer het opnieuw of mail ons direct op{" "}
          <a
            href={`mailto:${BUSINESS.email}`}
            className="underline hover:text-red-300 transition-colors"
          >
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
          {status === "loading" ? "Verzenden..." : "Verstuur bericht"}
        </span>
      </button>
    </form>
  );
}

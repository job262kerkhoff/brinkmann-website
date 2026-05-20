import { BUSINESS, GOOGLE_MAPS_URL, MAPS_EMBED_URL } from "@/lib/constants";

interface MapEmbedProps {
  title: string;
  className?: string;
}

export default function MapEmbed({ title, className = "" }: MapEmbedProps) {
  return (
    <div
      className={`relative overflow-hidden border border-[#2e2620] bg-[#1c1610] ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_24%,rgba(201,168,76,0.18),transparent_30%),linear-gradient(135deg,#1c1610_0%,#120e0a_58%,#251e16_100%)]" />
      <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(201,168,76,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(201,168,76,0.22)_1px,transparent_1px)] [background-size:44px_44px]" />

      <iframe
        src={MAPS_EMBED_URL}
        width="100%"
        height="100%"
        className="relative z-10 h-full w-full"
        style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
      />

      <div className="absolute inset-x-4 bottom-4 z-20 border border-[#c9a84c]/30 bg-[#120e0a]/88 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-md">
        <p className="mb-1 font-[var(--font-playfair)] text-xl text-[#f5f0e8]">
          {BUSINESS.name}
        </p>
        <p className="mb-4 font-[var(--font-inter)] text-sm leading-relaxed text-[#9e9282]">
          {BUSINESS.address}
        </p>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-[#c9a84c] px-5 py-3 font-[var(--font-inter)] text-sm font-medium tracking-wide text-[#c9a84c] transition-colors duration-300 hover:bg-[#c9a84c] hover:text-[#120e0a]"
        >
          Bekijk op Google Maps
        </a>
      </div>
    </div>
  );
}

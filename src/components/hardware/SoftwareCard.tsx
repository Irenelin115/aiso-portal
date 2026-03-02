"use client";

import type { SoftwareProduct } from "@/data/software";

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="mt-0.5 shrink-0">
      <circle cx="7.5" cy="7.5" r="7" stroke={color} strokeWidth="1.2" />
      <path d="M4.5 7.5L6.5 9.5L10.5 5.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SoftwareCard({
  sw,
  rank,
}: {
  sw: SoftwareProduct;
  rank: number;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col gap-5 hover:shadow-lg hover:border-gray-300 transition-all">

      {/* Header: logo + vendor + rank badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: sw.logoColor + "15",
              border: `1.5px solid ${sw.logoColor}30`,
            }}
          >
            <span
              className="text-[11px] font-black leading-tight text-center"
              style={{ color: sw.logoColor }}
            >
              {sw.logoText.length > 6 ? sw.logoText.slice(0, 4) : sw.logoText}
            </span>
          </div>
          <div>
            <p className="text-gray-900 text-[16px] font-bold leading-tight">
              {sw.productName}
            </p>
            <p className="text-gray-400 text-[13px]">{sw.vendor}</p>
          </div>
        </div>
        {rank <= 3 && (
          <span
            className="text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap"
            style={{
              backgroundColor: sw.logoColor + "12",
              color: sw.logoColor,
              border: `1px solid ${sw.logoColor}25`,
            }}
          >
            #{rank} Match
          </span>
        )}
      </div>

      {/* Tagline */}
      <p className="text-gray-500 text-[13px] leading-relaxed">{sw.tagline}</p>

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* Key Features */}
      <div>
        <p className="text-gray-400 text-[11px] font-semibold mb-2.5 uppercase tracking-widest">
          Key Features
        </p>
        <ul className="flex flex-col gap-2">
          {sw.keyFeatures.map((f) => (
            <li key={f} className="flex items-start gap-2 text-gray-700 text-[13px]">
              <CheckIcon color={sw.logoColor} />
              <span className="leading-relaxed">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Industries */}
      <div>
        <p className="text-gray-400 text-[11px] font-semibold mb-2.5 uppercase tracking-widest">
          Applicable Industries
        </p>
        <div className="flex flex-wrap gap-2">
          {sw.industries.map((ind) => (
            <span
              key={ind}
              className="text-[12px] font-medium px-3 py-1 rounded-full"
              style={{
                backgroundColor: sw.logoColor + "12",
                color: sw.logoColor,
                border: `1px solid ${sw.logoColor}25`,
              }}
            >
              {ind}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-auto pt-1">
        <button
          className="w-full py-3 rounded-xl text-[14px] font-semibold transition border hover:text-white"
          style={{ borderColor: sw.logoColor + "60", color: sw.logoColor }}
          onMouseEnter={(e) => {
            const btn = e.currentTarget as HTMLButtonElement;
            btn.style.backgroundColor = sw.logoColor;
            btn.style.borderColor = sw.logoColor;
          }}
          onMouseLeave={(e) => {
            const btn = e.currentTarget as HTMLButtonElement;
            btn.style.backgroundColor = "transparent";
            btn.style.borderColor = sw.logoColor + "60";
          }}
        >
          Request Demo
        </button>
      </div>
    </div>
  );
}

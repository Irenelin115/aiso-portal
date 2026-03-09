"use client";

import Image from "next/image";
import Link from "next/link";
import type { SoftwareProduct } from "@/data/software";

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="mt-0.5 shrink-0">
      <circle cx="7.5" cy="7.5" r="7" stroke={color} strokeWidth="1.2" />
      <path d="M4.5 7.5L6.5 9.5L10.5 5.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const LISTING_BLUE = "#2356D8";

export default function SoftwareCard({
  sw,
  isBundled = false,
  href,
  hideMedia = false,
}: {
  sw: SoftwareProduct;
  isBundled?: boolean;
  href?: string;
  hideMedia?: boolean;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col gap-5 hover:shadow-lg hover:border-gray-300 transition-all">

      {/* Header: logo + vendor + badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 overflow-hidden"
            style={{
              backgroundColor: sw.logoColor + "15",
              border: `1.5px solid ${sw.logoColor}30`,
            }}
          >
            {sw.logoImage ? (
              <Image
                src={sw.logoImage}
                alt={sw.productName}
                width={64}
                height={64}
                className="w-full h-full object-contain p-1.5"
              />
            ) : (
              <span
                className="text-[12px] font-black leading-tight text-center"
                style={{ color: sw.logoColor }}
              >
                {sw.logoText.length > 6 ? sw.logoText.slice(0, 4) : sw.logoText}
              </span>
            )}
          </div>
          <div>
            {href ? (
              <Link href={href} className="text-gray-900 text-[16px] font-bold leading-tight hover:text-[#2356D8] transition">
                {sw.productName}
              </Link>
            ) : (
              <p className="text-gray-900 text-[16px] font-bold leading-tight">
                {sw.productName}
              </p>
            )}
            <p className="text-gray-400 text-[13px]">{sw.vendor}</p>
          </div>
        </div>
        {isBundled ? (
          <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#2356D8] border border-blue-100 whitespace-nowrap">
            Included
          </span>
        ) : (
          <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-gray-50 text-gray-400 border border-gray-200 whitespace-nowrap">
            Optional
          </span>
        )}
      </div>

      {/* Product logo (software listing page only) */}
      {!hideMedia && sw.productLogoImage && (
        <div className="flex items-center justify-center py-3">
          <Image
            src={sw.productLogoImage}
            alt={`${sw.productName} logo`}
            width={240}
            height={80}
            className="h-16 w-auto object-contain"
          />
        </div>
      )}

      {/* Tagline */}
      <p className="text-gray-500 text-[13px] leading-relaxed">{sw.tagline}</p>

      {/* Product photo (software listing page only) */}
      {!hideMedia && sw.productPhoto && (
        <div className="rounded-xl overflow-hidden border border-gray-100">
          <Image
            src={sw.productPhoto}
            alt={`${sw.productName} screenshot`}
            width={600}
            height={300}
            className="w-full h-44 object-cover object-top"
          />
        </div>
      )}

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
              <CheckIcon color={href ? LISTING_BLUE : sw.logoColor} />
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
              className={
                href
                  ? "text-[12px] font-medium px-3 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200"
                  : "text-[12px] font-medium px-3 py-1 rounded-full"
              }
              style={href ? undefined : {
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
      <div className="mt-auto pt-1 flex flex-col gap-2">
        {href ? (
          /* Software listing page: More Information → detail page */
          <Link
            href={href}
            className="w-full py-3 rounded-xl text-[14px] font-semibold text-center flex items-center justify-center gap-1.5 border border-[#2356D8]/50 text-[#2356D8] transition hover:bg-[#2356D8] hover:border-[#2356D8] hover:text-white"
          >
            More Information
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        ) : sw.productUrl || sw.demoUrl ? (
          /* Hardware detail page: original Product Website + Watch Video */
          <>
            {sw.productUrl && (
              <a
                href={sw.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl text-[14px] font-semibold text-center transition border flex items-center justify-center gap-1.5"
                style={{ borderColor: sw.logoColor + "60", color: sw.logoColor }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.backgroundColor = sw.logoColor;
                  el.style.borderColor = sw.logoColor;
                  el.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.backgroundColor = "transparent";
                  el.style.borderColor = sw.logoColor + "60";
                  el.style.color = sw.logoColor;
                }}
              >
                Product Website
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5.5M9.5 2.5V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
            {sw.demoUrl && (
              <a
                href={sw.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl text-[14px] font-semibold text-center transition bg-gray-50 border border-gray-200 text-gray-600 flex items-center justify-center gap-1.5 hover:bg-gray-100 hover:border-gray-300"
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6.5" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M5.5 4.5L10 7L5.5 9.5V4.5Z" fill="currentColor" />
                </svg>
                Watch Video
              </a>
            )}
          </>
        ) : (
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
        )}
      </div>
    </div>
  );
}

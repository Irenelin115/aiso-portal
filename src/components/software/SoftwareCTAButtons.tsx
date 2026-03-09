"use client";

export default function SoftwareCTAButtons({
  productUrl,
  demoUrl,
  logoColor,
}: {
  productUrl?: string;
  demoUrl?: string;
  logoColor: string;
}) {
  if (!productUrl && !demoUrl) return null;

  return (
    <div className="border-t border-gray-100 pt-6 flex gap-3 flex-wrap">
      {productUrl && (
        <a
          href={productUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-6 py-3 rounded-xl text-[14px] font-semibold transition border"
          style={{ borderColor: logoColor + "60", color: logoColor }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.backgroundColor = logoColor;
            el.style.borderColor = logoColor;
            el.style.color = "white";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.backgroundColor = "transparent";
            el.style.borderColor = logoColor + "60";
            el.style.color = logoColor;
          }}
        >
          Product Website
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5.5M9.5 2.5V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      )}
      {demoUrl && (
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-6 py-3 rounded-xl text-[14px] font-semibold transition bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100 hover:border-gray-300"
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6.5" stroke="currentColor" strokeWidth="1.2" />
            <path d="M5.5 4.5L10 7L5.5 9.5V4.5Z" fill="currentColor" />
          </svg>
          Watch Video
        </a>
      )}
    </div>
  );
}

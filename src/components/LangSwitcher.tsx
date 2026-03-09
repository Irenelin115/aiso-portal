"use client";

import { useState } from "react";

const LANGUAGES = [
  { code: "EN", label: "English" },
  { code: "中", label: "繁體中文" },
  { code: "日", label: "日本語" },
];

export default function LangSwitcher() {
  const [selected, setSelected] = useState(LANGUAGES[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 text-white text-[14px] font-medium hover:text-blue-200 transition"
      >
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 2C10 2 7 6 7 10C7 14 10 18 10 18" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10 2C10 2 13 6 13 10C13 14 10 18 10 18" stroke="currentColor" strokeWidth="1.4" />
          <line x1="2.5" y1="10" x2="17.5" y2="10" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        {selected.code}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
          className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50 min-w-[140px]">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => { setSelected(lang); setOpen(false); }}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-left transition hover:bg-blue-50 ${
                  selected.code === lang.code
                    ? "text-[#2356D8] font-semibold bg-blue-50"
                    : "text-gray-700"
                }`}
              >
                <span className="w-5 text-center font-semibold text-[12px]">{lang.code}</span>
                <span>{lang.label}</span>
                {selected.code === lang.code && (
                  <svg className="ml-auto" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke="#2356D8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

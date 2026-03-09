"use client";

import { useEffect, useRef } from "react";

export default function ContactModal({ onClose }: { onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">

        {/* Header */}
        <div className="bg-[#2356D8] px-8 py-6 flex items-center justify-between">
          <div>
            <p className="text-blue-200 text-[12px] font-semibold uppercase tracking-widest mb-1">Get in Touch</p>
            <h2 className="text-white text-[22px] font-bold">Contact AISO</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-blue-200 hover:bg-white/20 hover:text-white transition"
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => { e.preventDefault(); onClose(); }}
          className="px-8 py-7 flex flex-col gap-5"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-500 text-[12px] font-semibold uppercase tracking-wider">Name *</label>
              <input
                required
                type="text"
                placeholder="Your name"
                className="border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-800 placeholder-gray-300 outline-none focus:border-[#2356D8] focus:ring-2 focus:ring-[#2356D8]/10 transition"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-500 text-[12px] font-semibold uppercase tracking-wider">Email *</label>
              <input
                required
                type="email"
                placeholder="you@company.com"
                className="border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-800 placeholder-gray-300 outline-none focus:border-[#2356D8] focus:ring-2 focus:ring-[#2356D8]/10 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-500 text-[12px] font-semibold uppercase tracking-wider">Company</label>
              <input
                type="text"
                placeholder="Organization"
                className="border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-800 placeholder-gray-300 outline-none focus:border-[#2356D8] focus:ring-2 focus:ring-[#2356D8]/10 transition"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-gray-500 text-[12px] font-semibold uppercase tracking-wider">Inquiry Type</label>
              <select className="border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-600 outline-none focus:border-[#2356D8] focus:ring-2 focus:ring-[#2356D8]/10 transition bg-white appearance-none">
                <option>General Inquiry</option>
                <option>Hardware</option>
                <option>Software</option>
                <option>Partnership</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-gray-500 text-[12px] font-semibold uppercase tracking-wider">Message *</label>
            <textarea
              required
              rows={4}
              placeholder="Tell us about your needs..."
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-800 placeholder-gray-300 outline-none focus:border-[#2356D8] focus:ring-2 focus:ring-[#2356D8]/10 transition resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#2356D8] text-white text-[15px] font-semibold hover:bg-[#1a44b8] transition mt-1"
          >
            Send Message
          </button>

          <p className="text-center text-gray-400 text-[12px]">
            Our team will get back to you within 1–2 business days.
          </p>
        </form>

      </div>
    </div>
  );
}

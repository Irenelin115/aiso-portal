"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { softwareProducts } from "@/data/software";
import SoftwareCard from "@/components/hardware/SoftwareCard";

const BUNDLED_IDS = ["systalk-viki", "digirunner"];

// Normalize vendor names for filter tabs
function normalizeVendor(vendor: string): string {
  if (vendor.startsWith("TPIsoftware")) return "TPIsoftware";
  return vendor;
}

export default function SoftwarePage() {
  const bundled = BUNDLED_IDS
    .map((id) => softwareProducts.find((sw) => sw.id === id))
    .filter(Boolean) as typeof softwareProducts;
  const optional = softwareProducts.filter((sw) => !BUNDLED_IDS.includes(sw.id));

  // All products: bundled first, then optional
  const allProducts = [...bundled, ...optional];
  const vendors = ["All", ...Array.from(new Set(allProducts.map((sw) => normalizeVendor(sw.vendor))))];

  const [activeVendor, setActiveVendor] = useState("All");
  const filtered =
    activeVendor === "All"
      ? allProducts
      : allProducts.filter((sw) => normalizeVendor(sw.vendor) === activeVendor);

  return (
    <div className="min-h-screen bg-[#F3F5FB]">
      <Header />

      {/* ── Hero ── */}
      <section
        className="px-10 pt-20 pb-14 text-center"
        style={{
          background: "linear-gradient(160deg, #1a3577 0%, #2356D8 55%, #4a7fe8 100%)",
        }}
      >
        <h1 className="text-[48px] font-bold text-white mb-4">
          Explore AI Software Solutions
        </h1>
        <p className="text-[16px] text-blue-100 max-w-xl mx-auto">
          AISO-certified software partners validated for seamless deployment on AISO
          hardware infrastructure.
        </p>
      </section>

      {/* ── Software Grid ── */}
      <section className="px-10 pt-10 pb-20 max-w-[1400px] mx-auto">

        {/* Bundled notice */}
        <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl px-5 py-4 mb-8">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-0.5">
            <circle cx="10" cy="10" r="9" stroke="#2356D8" strokeWidth="1.5" />
            <path d="M6 10L8.5 12.5L14 7" stroke="#2356D8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="text-[13px] text-[#2356D8]">
            <span className="font-semibold">digiRunner</span> and{" "}
            <span className="font-semibold">SysTalk.VIKI</span> are bundled with every
            hardware purchase — included at no additional cost.
          </p>
        </div>

        {/* Vendor filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {vendors.map((v) => (
            <button
              key={v}
              onClick={() => setActiveVendor(v)}
              className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all ${
                activeVendor === v
                  ? "bg-[#2356D8] text-white shadow-sm"
                  : "bg-white text-gray-500 border border-gray-200 hover:border-[#2356D8] hover:text-[#2356D8]"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6">
          {filtered.map((sw) => (
            <SoftwareCard
              key={sw.id}
              sw={sw}
              isBundled={BUNDLED_IDS.includes(sw.id)}
              href={`/software/${sw.id}`}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

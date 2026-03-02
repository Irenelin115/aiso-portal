"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { hardwareProducts } from "@/data/hardware";

// ─── Icons ─────────────────────────────────────────────────────────────────────

function GpuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="5" width="14" height="10" rx="2" stroke="#2356D8" strokeWidth="1.5" />
      <rect x="6" y="8" width="8" height="4" rx="1" stroke="#2356D8" strokeWidth="1.2" />
      <line x1="5" y1="3" x2="5" y2="5" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="8" y1="3" x2="8" y2="5" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="11" y1="3" x2="11" y2="5" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="14" y1="3" x2="14" y2="5" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="5" y1="15" x2="5" y2="17" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="8" y1="15" x2="8" y2="17" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="11" y1="15" x2="11" y2="17" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="14" y1="15" x2="14" y2="17" stroke="#2356D8" strokeWidth="1.5" />
    </svg>
  );
}

function RamIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="7" width="16" height="8" rx="1.5" stroke="#2356D8" strokeWidth="1.5" />
      <rect x="5" y="9.5" width="2" height="3" rx="0.5" stroke="#2356D8" strokeWidth="1.2" />
      <rect x="9" y="9.5" width="2" height="3" rx="0.5" stroke="#2356D8" strokeWidth="1.2" />
      <rect x="13" y="9.5" width="2" height="3" rx="0.5" stroke="#2356D8" strokeWidth="1.2" />
      <line x1="6" y1="5" x2="6" y2="7" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="10" y1="5" x2="10" y2="7" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="14" y1="5" x2="14" y2="7" stroke="#2356D8" strokeWidth="1.5" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M11 2L4 11H10L9 18L16 9H10L11 2Z" stroke="#2356D8" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function SpecIcon({ type }: { type: string }) {
  if (type === "gpu") return <GpuIcon />;
  if (type === "ram") return <RamIcon />;
  return <BoltIcon />;
}

// ─── Filter ────────────────────────────────────────────────────────────────────

const filterTabs = ["All", "AI Server", "Edge Computing", "Workstation"];
const typeMap: Record<string, string> = {
  "AI Server": "server",
  "Edge Computing": "edge",
  "Workstation": "workstation",
};

// ─── Product Card ──────────────────────────────────────────────────────────────

function ProductCard({ product }: { product: (typeof hardwareProducts)[0] }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col gap-5 hover:shadow-lg hover:border-blue-200 transition-all">
      {/* Category badge */}
      <div className="inline-flex">
        <span className="bg-blue-50 text-blue-700 text-[12px] font-medium px-3 py-1 rounded-full border border-blue-100">
          {product.category}
        </span>
      </div>

      {/* Name & brand */}
      <div>
        <h3 className="text-gray-900 text-[20px] font-bold leading-tight mb-1">
          {product.name}
        </h3>
        <p className="text-gray-400 text-[14px]">{product.brand}</p>
      </div>

      {/* Specs */}
      <div className="flex flex-col gap-3">
        {product.specs.map((spec, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="mt-0.5 shrink-0">
              <SpecIcon type={spec.icon} />
            </div>
            <div>
              <p className="text-gray-800 text-[14px] font-semibold leading-tight">{spec.main}</p>
              <p className="text-gray-400 text-[12px]">{spec.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* Best For */}
      <div>
        <p className="text-gray-700 text-[13px] font-semibold mb-2">Best For:</p>
        <div className="flex flex-wrap gap-2">
          {product.bestFor.map((tag) => (
            <span key={tag} className="border border-gray-200 text-gray-500 text-[12px] px-3 py-1 rounded-lg bg-gray-50">
              {tag}
            </span>
          ))}
          {product.extraCount > 0 && (
            <span className="border border-gray-200 text-gray-400 text-[12px] px-3 py-1 rounded-lg bg-gray-50">
              +{product.extraCount} more
            </span>
          )}
        </div>
      </div>

      {/* Price + CTA */}
      <div className="mt-auto pt-1">
        <p className="text-[#2356D8] text-[17px] font-bold mb-3">{product.price}</p>
        <Link
          href={`/hardware/${product.slug}`}
          className="block w-full border border-[#2356D8] text-[#2356D8] py-3 rounded-xl text-[14px] font-semibold text-center hover:bg-[#2356D8] hover:text-white transition"
        >
          View Specifications
        </Link>
      </div>
    </div>
  );
}

// ─── What Happens Next ─────────────────────────────────────────────────────────

function WhatHappensNext() {
  const steps = [
    {
      number: "1",
      title: "Intelligent Matching",
      description: "Our algorithm analyzes compatibility based on specs and requirements",
    },
    {
      number: "2",
      title: "Compatibility Scores",
      description: "Get ranked software solutions with detailed compatibility metrics",
    },
    {
      number: "3",
      title: "Complete Solution",
      description: "View complete specs, pricing, and deployment options",
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl px-10 py-10 shadow-sm">
      <h2 className="text-gray-900 text-[20px] font-bold mb-8">What Happens Next?</h2>
      <div className="grid grid-cols-3 gap-8">
        {steps.map((step) => (
          <div key={step.number} className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-full bg-[#2356D8] flex items-center justify-center text-white text-[14px] font-bold shrink-0">
              {step.number}
            </div>
            <div>
              <p className="text-gray-800 text-[15px] font-semibold mb-1">{step.title}</p>
              <p className="text-gray-500 text-[13px] leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function HardwarePage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? hardwareProducts
      : hardwareProducts.filter((p) => p.categoryType === typeMap[activeFilter]);

  return (
    <div className="min-h-screen bg-[#F3F5FB]">
      <Header />

      {/* Hero */}
      <section
        className="px-10 pt-20 pb-14 text-center"
        style={{
          background: "linear-gradient(160deg, #1a3577 0%, #2356D8 55%, #4a7fe8 100%)",
        }}
      >
        <h1 className="text-[48px] font-bold text-white mb-4">
          Choose Your AI Hardware
        </h1>
        <p className="text-[16px] text-blue-100 max-w-xl mx-auto">
          Select your preferred AI hardware infrastructure, and we&apos;ll recommend
          the best compatible software solutions.
        </p>
      </section>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-3 px-10 py-8">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-5 py-2.5 rounded-full text-[14px] font-medium transition ${
              activeFilter === tab
                ? "bg-[#2356D8] text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-500 hover:border-blue-300 hover:text-[#2356D8]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <section className="px-10 pb-12 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* What Happens Next */}
      <section className="px-10 pb-20 max-w-[1200px] mx-auto">
        <WhatHappensNext />
      </section>

      <Footer />
    </div>
  );
}

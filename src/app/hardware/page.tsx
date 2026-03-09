"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { hardwareProducts, HardwareProduct } from "@/data/hardware";
import QuoteModal from "@/components/hardware/QuoteModal";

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

function NetworkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="#2356D8" strokeWidth="1.5" />
      <path d="M10 3C10 3 7 6.5 7 10C7 13.5 10 17 10 17" stroke="#2356D8" strokeWidth="1.2" />
      <path d="M10 3C10 3 13 6.5 13 10C13 13.5 10 17 10 17" stroke="#2356D8" strokeWidth="1.2" />
      <line x1="3" y1="10" x2="17" y2="10" stroke="#2356D8" strokeWidth="1.2" />
    </svg>
  );
}

function StorageIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <ellipse cx="10" cy="7" rx="7" ry="2.8" stroke="#2356D8" strokeWidth="1.5" />
      <path d="M3 7v6c0 1.55 3.134 2.8 7 2.8s7-1.25 7-2.8V7" stroke="#2356D8" strokeWidth="1.5" />
      <line x1="3" y1="10" x2="17" y2="10" stroke="#2356D8" strokeWidth="1" strokeDasharray="2 1.5" />
    </svg>
  );
}

function SpecIcon({ type }: { type: string }) {
  if (type === "gpu") return <GpuIcon />;
  if (type === "ram") return <RamIcon />;
  if (type === "network") return <NetworkIcon />;
  if (type === "storage") return <StorageIcon />;
  return <BoltIcon />;
}

// ─── Image Gallery Modal ────────────────────────────────────────────────────────

function ImageGalleryModal({
  product,
  activeIndex,
  onClose,
  onIndexChange,
}: {
  product: HardwareProduct;
  activeIndex: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const images = product.galleryImages ?? [];

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-[90vw] max-w-[1100px] max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-4 border-b border-gray-100 shrink-0">
          <span className="text-gray-800 text-[18px] font-bold">{product.brand}</span>
          <span className="text-[#2356D8] text-[18px] font-bold">{product.name}</span>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 text-2xl transition"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Thumbnail strip */}
          <div className="w-[160px] shrink-0 border-r border-gray-100 flex flex-col overflow-y-auto p-3 gap-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => onIndexChange(i)}
                className={`border-2 rounded-lg overflow-hidden shrink-0 transition ${
                  i === activeIndex ? "border-[#2356D8]" : "border-transparent hover:border-gray-300"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} ${i + 1}`}
                  width={140}
                  height={90}
                  className="w-full h-[80px] object-contain bg-gray-50"
                />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className="flex-1 relative flex items-center justify-center p-8 bg-gray-50">
            <Image
              src={images[activeIndex]}
              alt={product.name}
              width={800}
              height={600}
              className="max-w-full max-h-full object-contain"
            />

            {activeIndex > 0 && (
              <button
                onClick={() => onIndexChange(activeIndex - 1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 shadow-sm text-xl transition"
              >
                ‹
              </button>
            )}
            {activeIndex < images.length - 1 && (
              <button
                onClick={() => onIndexChange(activeIndex + 1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 shadow-sm text-xl transition"
              >
                ›
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Filter ────────────────────────────────────────────────────────────────────

const filterTabs = ["All", "AI Server", "Workstation"];
const typeMap: Record<string, string> = {
  "AI Server": "server",
  "Workstation": "workstation",
};

// ─── Product Card ──────────────────────────────────────────────────────────────

function ProductCard({
  product,
  onImageClick,
  onQuoteClick,
}: {
  product: HardwareProduct;
  onImageClick: () => void;
  onQuoteClick: () => void;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col gap-5 hover:shadow-lg hover:border-blue-200 transition-all">
      {/* Vendor badge */}
      <div className="inline-flex">
        <span className="bg-blue-50 text-blue-700 text-[12px] font-medium px-3 py-1 rounded-full border border-blue-100">
          {product.brand}
        </span>
      </div>

      {/* Product image */}
      {product.cardImage && (
        <div
          className="w-full h-[180px] flex items-center justify-center cursor-pointer rounded-xl overflow-hidden bg-gray-50 hover:bg-gray-100 transition"
          onClick={onImageClick}
        >
          <Image
            src={product.cardImage}
            alt={product.name}
            width={320}
            height={180}
            className="max-h-[180px] w-auto object-contain"
          />
        </div>
      )}

      {/* Name */}
      <div>
        <h3 className="text-gray-900 text-[20px] font-bold leading-tight mb-1">
          {product.name}
        </h3>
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
        <button
          onClick={onQuoteClick}
          className="block w-full bg-[#2356D8] text-white py-3 rounded-xl text-[14px] font-semibold text-center hover:bg-[#1d4abf] transition shadow-sm mb-2"
        >
          Request Information
        </button>
        <Link
          href={`/hardware/${product.slug}`}
          className="block w-full border border-[#2356D8] text-[#2356D8] py-3 rounded-xl text-[14px] font-semibold text-center hover:bg-blue-50 transition mb-2"
        >
          View Specifications
        </Link>
        {product.datasheetUrl && (
          <a
            href={product.datasheetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-gray-400 text-[13px] hover:text-[#2356D8] transition mt-2 ml-1"
          >
            Official Website
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5.5M9.5 2.5V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        )}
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
  const [quoteSlug, setQuoteSlug] = useState<string | null>(null);
  const [galleryState, setGalleryState] = useState<{
    product: HardwareProduct;
    activeIndex: number;
  } | null>(null);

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
      <section className="px-10 pb-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              onImageClick={() => setGalleryState({ product, activeIndex: 0 })}
              onQuoteClick={() => setQuoteSlug(product.slug)}
            />
          ))}
        </div>
      </section>

      {/* What Happens Next */}
      <section className="px-10 pb-20 max-w-[1400px] mx-auto">
        <WhatHappensNext />
      </section>

      <Footer />

      {/* Quote Modal */}
      <QuoteModal
        isOpen={quoteSlug !== null}
        onClose={() => setQuoteSlug(null)}
        defaultHardwareSlug={quoteSlug ?? ""}
      />

      {/* Image Gallery Modal */}
      {galleryState && (
        <ImageGalleryModal
          product={galleryState.product}
          activeIndex={galleryState.activeIndex}
          onClose={() => setGalleryState(null)}
          onIndexChange={(i) =>
            setGalleryState((prev) => prev ? { ...prev, activeIndex: i } : null)
          }
        />
      )}
    </div>
  );
}

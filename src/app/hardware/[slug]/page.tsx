import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { hardwareProducts } from "@/data/hardware";
import { softwareProducts } from "@/data/software";
import SoftwareCard from "@/components/hardware/SoftwareCard";
import QuoteButton from "@/components/hardware/QuoteButton";
import HardwareImageGallery from "@/components/hardware/HardwareImageGallery";

// ─── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return hardwareProducts.map((p) => ({ slug: p.slug }));
}

// ─── Full Spec icon mapping ────────────────────────────────────────────────────

function specIconType(label: string): string {
  if (label === "GPU") return "gpu";
  if (label === "Memory") return "ram";
  if (label === "aiDAPTIVCache" || label === "OS Drive") return "storage";
  if (label === "OS Version") return "network";
  return "bolt";
}

function SpecRowIcon({ type }: { type: string }) {
  const color = "#4FC3F7";
  if (type === "gpu") return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <rect x="3" y="5" width="14" height="10" rx="2" stroke={color} strokeWidth="1.5" />
      <rect x="6" y="8" width="8" height="4" rx="1" stroke={color} strokeWidth="1.2" />
      <line x1="5" y1="3" x2="5" y2="5" stroke={color} strokeWidth="1.5" />
      <line x1="8" y1="3" x2="8" y2="5" stroke={color} strokeWidth="1.5" />
      <line x1="11" y1="3" x2="11" y2="5" stroke={color} strokeWidth="1.5" />
      <line x1="14" y1="3" x2="14" y2="5" stroke={color} strokeWidth="1.5" />
      <line x1="5" y1="15" x2="5" y2="17" stroke={color} strokeWidth="1.5" />
      <line x1="8" y1="15" x2="8" y2="17" stroke={color} strokeWidth="1.5" />
      <line x1="11" y1="15" x2="11" y2="17" stroke={color} strokeWidth="1.5" />
      <line x1="14" y1="15" x2="14" y2="17" stroke={color} strokeWidth="1.5" />
    </svg>
  );
  if (type === "ram") return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <rect x="2" y="7" width="16" height="8" rx="1.5" stroke={color} strokeWidth="1.5" />
      <rect x="5" y="9.5" width="2" height="3" rx="0.5" stroke={color} strokeWidth="1.2" />
      <rect x="9" y="9.5" width="2" height="3" rx="0.5" stroke={color} strokeWidth="1.2" />
      <rect x="13" y="9.5" width="2" height="3" rx="0.5" stroke={color} strokeWidth="1.2" />
      <line x1="6" y1="5" x2="6" y2="7" stroke={color} strokeWidth="1.5" />
      <line x1="10" y1="5" x2="10" y2="7" stroke={color} strokeWidth="1.5" />
      <line x1="14" y1="5" x2="14" y2="7" stroke={color} strokeWidth="1.5" />
    </svg>
  );
  if (type === "storage") return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <ellipse cx="10" cy="7" rx="7" ry="2.8" stroke={color} strokeWidth="1.5" />
      <path d="M3 7v6c0 1.55 3.134 2.8 7 2.8s7-1.25 7-2.8V7" stroke={color} strokeWidth="1.5" />
      <line x1="3" y1="10" x2="17" y2="10" stroke={color} strokeWidth="1" strokeDasharray="2 1.5" />
    </svg>
  );
  if (type === "network") return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <circle cx="10" cy="10" r="7" stroke={color} strokeWidth="1.5" />
      <path d="M10 3C10 3 7 6.5 7 10C7 13.5 10 17 10 17" stroke={color} strokeWidth="1.2" />
      <path d="M10 3C10 3 13 6.5 13 10C13 13.5 10 17 10 17" stroke={color} strokeWidth="1.2" />
      <line x1="3" y1="10" x2="17" y2="10" stroke={color} strokeWidth="1.2" />
    </svg>
  );
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <path d="M11 2L4 11H10L9 18L16 9H10L11 2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default async function HardwareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = hardwareProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const BUNDLED_IDS = ["digirunner", "systalk-viki"];

  const bundledSoftware = BUNDLED_IDS
    .map((id) => softwareProducts.find((sw) => sw.id === id))
    .filter(Boolean) as typeof softwareProducts;

  const optionalSoftware = product.optionalSoftwareIds
    .map((id) => softwareProducts.find((sw) => sw.id === id))
    .filter(Boolean) as typeof softwareProducts;

  return (
    <div className="min-h-screen bg-[#F3F5FB]">
      <Header />

      {/* ── Breadcrumb ── */}
      <div className="px-10 pt-8 pb-0 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-2 text-[13px] text-gray-400">
          <Link href="/hardware" className="hover:text-[#2356D8] transition">
            Hardware
          </Link>
          <span>/</span>
          <span className="text-gray-600">{product.name}</span>
        </div>
      </div>

      {/* ── Hardware Detail Card ── */}
      <section className="px-10 pt-6 pb-12 max-w-[1400px] mx-auto">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* Left: badge + name + description + image */}
            <div className="flex-1">
              <span className="bg-blue-50 text-blue-700 text-[12px] font-medium px-3 py-1 rounded-full border border-blue-100">
                {product.brand}
              </span>
              <h1 className="text-gray-900 text-[36px] font-bold mt-4 mb-1">
                {product.name}
              </h1>
              <p className="text-gray-400 text-[15px] mb-6">{product.brand}</p>
              <div
                className="text-gray-600 text-[15px] leading-relaxed [&_strong]:font-semibold [&_strong]:text-gray-800"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />

              {/* Product image gallery */}
              {product.cardImage && product.galleryImages && (
                <HardwareImageGallery
                  cardImage={product.cardImage}
                  galleryImages={product.galleryImages}
                  productName={product.name}
                  brand={product.brand}
                />
              )}
            </div>

            {/* Right: full spec table with icons + CTA */}
            <div className="lg:w-[400px] shrink-0">
              <p className="text-gray-400 text-[12px] font-semibold uppercase tracking-widest mb-4">
                Full Specifications
              </p>
              <div className="divide-y divide-gray-100">
                {product.fullSpecs.map((s) => (
                  <div key={s.label} className="flex items-center justify-between py-3 gap-4">
                    <div className="flex items-center gap-2 shrink-0">
                      <SpecRowIcon type={specIconType(s.label)} />
                      <span className="text-gray-400 text-[13px]">{s.label}</span>
                    </div>
                    <span className="text-gray-700 text-[13px] text-right font-medium">{s.value}</span>
                  </div>
                ))}
              </div>

              <QuoteButton price={product.price} hardwareSlug={product.slug} />
              {product.datasheetUrl && (
                <a
                  href={product.datasheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full mt-3 border border-gray-300 text-gray-600 py-3 rounded-xl text-[14px] font-semibold text-center hover:border-[#2356D8] hover:text-[#2356D8] transition"
                >
                  Datasheet
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Software Recommendations ── */}
      <section className="px-10 pb-20 max-w-[1400px] mx-auto">
        <div className="mb-8">
          <h2 className="text-gray-900 text-[28px] font-bold mb-2">
            Compatible Software Solutions
          </h2>
          <p className="text-gray-500 text-[15px]">
            AISO-certified software partners that run optimally on{" "}
            <span className="text-[#2356D8] font-semibold">{product.name}</span>.
          </p>
        </div>

        {/* Bundled */}
        <div className="mb-3 flex items-center gap-3">
          <span className="text-[13px] font-semibold text-[#2356D8] uppercase tracking-widest">
            Included with Hardware
          </span>
          <div className="flex-1 h-px bg-blue-100" />
        </div>
        <div className="grid grid-cols-3 gap-6 mb-10">
          {bundledSoftware.map((sw) => (
            <SoftwareCard key={sw.id} sw={sw} isBundled hideMedia />
          ))}
        </div>

        {/* Optional */}
        <div className="mb-3 flex items-center gap-3">
          <span className="text-[13px] font-semibold text-gray-400 uppercase tracking-widest">
            Optional Add-ons
          </span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
        <div className="grid grid-cols-3 gap-6">
          {optionalSoftware.map((sw) => (
            <SoftwareCard key={sw.id} sw={sw} isBundled={false} hideMedia />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

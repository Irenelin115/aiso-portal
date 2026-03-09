import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { softwareProducts } from "@/data/software";
import { hardwareProducts } from "@/data/hardware";
import SoftwareCTAButtons from "@/components/software/SoftwareCTAButtons";
import ProductPhotoCarousel from "@/components/software/ProductPhotoCarousel";

// ─── Static params ──────────────────────────────────────────────────────────

export function generateStaticParams() {
  return softwareProducts.map((sw) => ({ slug: sw.id }));
}

// ─── Icons ──────────────────────────────────────────────────────────────────

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="mt-0.5 shrink-0">
      <circle cx="7.5" cy="7.5" r="7" stroke={color} strokeWidth="1.2" />
      <path d="M4.5 7.5L6.5 9.5L10.5 5.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────

const BUNDLED_IDS = ["systalk-viki", "digirunner"];

export default async function SoftwareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const software = softwareProducts.find((sw) => sw.id === slug);
  if (!software) notFound();

  const isBundled = BUNDLED_IDS.includes(software.id);
  const compatibleHardware = isBundled
    ? hardwareProducts
    : hardwareProducts.filter((hw) => hw.optionalSoftwareIds.includes(software.id));

  return (
    <div className="min-h-screen bg-[#F3F5FB]">
      <Header />

      {/* ── Breadcrumb ── */}
      <div className="px-10 pt-8 pb-0 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-2 text-[13px] text-gray-400">
          <Link href="/software" className="hover:text-[#2356D8] transition">
            Software
          </Link>
          <span>/</span>
          <span className="text-gray-600">{software.productName}</span>
        </div>
      </div>

      {/* ── Detail Card ── */}
      <section className="px-10 pt-6 pb-20 max-w-[1400px] mx-auto">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* Left: product info */}
            <div className="flex-1">
              {/* Vendor badge */}
              <span
                className="inline-block text-[12px] font-medium px-3 py-1 rounded-full border"
                style={{
                  backgroundColor: software.logoColor + "12",
                  color: software.logoColor,
                  borderColor: software.logoColor + "30",
                }}
              >
                {software.vendor}
              </span>

              {/* Logo + Name */}
              <div className="flex items-center gap-5 mt-5 mb-3">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden"
                  style={{
                    backgroundColor: software.logoColor + "15",
                    border: `1.5px solid ${software.logoColor}30`,
                  }}
                >
                  {software.logoImage ? (
                    <Image
                      src={software.logoImage}
                      alt={software.productName}
                      width={80}
                      height={80}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <span
                      className="text-[12px] font-black leading-tight text-center px-1"
                      style={{ color: software.logoColor }}
                    >
                      {software.logoText.length > 6
                        ? software.logoText.slice(0, 4)
                        : software.logoText}
                    </span>
                  )}
                </div>
                <div>
                  <h1 className="text-gray-900 text-[32px] font-bold leading-tight">
                    {software.productName}
                  </h1>
                  <p className="text-gray-400 text-[15px] mt-0.5">{software.vendor}</p>
                </div>
              </div>

              {/* Tagline */}
              <p className="text-gray-400 text-[15px] italic mb-6">{software.tagline}</p>

              {/* Description */}
              {software.description && (
                <>
                  <div className="border-t border-gray-100 mb-6" />
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
                    {software.description}
                  </p>
                </>
              )}

              {/* Product Photo — carousel if multiple, single if one */}
              {software.productPhotos && software.productPhotos.length > 0 ? (
                <ProductPhotoCarousel
                  photos={software.productPhotos}
                  productName={software.productName}
                />
              ) : software.productPhoto ? (
                <div className="rounded-xl overflow-hidden border border-gray-100 mb-6">
                  <Image
                    src={software.productPhoto}
                    alt={`${software.productName} screenshot`}
                    width={900}
                    height={480}
                    className="w-full object-cover object-top"
                  />
                </div>
              ) : null}

              {/* Key Features */}
              <div className="border-t border-gray-100 pt-6 mb-6">
                <p className="text-gray-400 text-[11px] font-semibold mb-4 uppercase tracking-widest">
                  Key Features
                </p>
                <ul className="flex flex-col gap-3">
                  {software.keyFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-gray-700 text-[14px]">
                      <CheckIcon color={software.logoColor} />
                      <span className="leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Target Industries */}
              <div className="border-t border-gray-100 pt-6 mb-6">
                <p className="text-gray-400 text-[11px] font-semibold mb-4 uppercase tracking-widest">
                  Target Industries
                </p>
                <div className="flex flex-wrap gap-2">
                  {software.industries.map((ind) => (
                    <span
                      key={ind}
                      className="text-[12px] font-medium px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: software.logoColor + "12",
                        color: software.logoColor,
                        border: `1px solid ${software.logoColor}25`,
                      }}
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              {/* Target User Groups */}
              {software.targetUsers && software.targetUsers.length > 0 && (
                <div className="border-t border-gray-100 pt-6 mb-6">
                  <p className="text-gray-400 text-[11px] font-semibold mb-4 uppercase tracking-widest">
                    Target User Groups
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {software.targetUsers.map((user) => (
                      <span
                        key={user}
                        className="text-[12px] font-medium px-3 py-1 rounded-full bg-gray-50 text-gray-600 border border-gray-200"
                      >
                        {user}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <SoftwareCTAButtons
                productUrl={software.productUrl}
                demoUrl={software.demoUrl}
                logoColor={software.logoColor}
              />
            </div>

            {/* Right: Compatible Hardware */}
            <div className="lg:w-[380px] shrink-0">
              {/* Bundled / Optional indicator */}
              {isBundled ? (
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 flex items-start gap-3">
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-0.5">
                    <circle cx="10" cy="10" r="9" stroke="#2356D8" strokeWidth="1.5" />
                    <path d="M6 10L8.5 12.5L14 7" stroke="#2356D8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <p className="text-[#2356D8] text-[13px] font-semibold">Included with All Hardware</p>
                    <p className="text-blue-400 text-[12px] mt-0.5">
                      Bundled with every AISO hardware package at no extra cost.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6 flex items-start gap-3">
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-0.5">
                    <circle cx="10" cy="10" r="9" stroke="#9CA3AF" strokeWidth="1.5" />
                    <path d="M10 6v4.5M10 13v.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <div>
                    <p className="text-gray-600 text-[13px] font-semibold">Optional Add-on</p>
                    <p className="text-gray-400 text-[12px] mt-0.5">
                      Available as an optional add-on for compatible hardware configurations.
                    </p>
                  </div>
                </div>
              )}

              <p className="text-gray-400 text-[12px] font-semibold uppercase tracking-widest mb-4">
                Compatible Hardware
              </p>
              <div className="flex flex-col gap-3">
                {compatibleHardware.map((hw) => {
                  const gpuSpec = hw.fullSpecs.find((s) => s.label === "GPU");
                  return (
                    <Link
                      key={hw.slug}
                      href={`/hardware/${hw.slug}`}
                      className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-xl hover:border-[#2356D8] hover:bg-blue-50/40 transition group"
                    >
                      {hw.cardImage && (
                        <div className="w-16 h-12 shrink-0 flex items-center justify-center">
                          <Image
                            src={hw.cardImage}
                            alt={hw.name}
                            width={64}
                            height={48}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-800 text-[14px] font-semibold leading-tight">
                          {hw.name}
                        </p>
                        <p className="text-gray-400 text-[12px]">{hw.brand}</p>
                        {gpuSpec && (
                          <p className="text-gray-500 text-[11px] mt-0.5 truncate">
                            {gpuSpec.value}
                          </p>
                        )}
                      </div>
                      <svg
                        width="14" height="14" viewBox="0 0 14 14" fill="none"
                        className="shrink-0 text-gray-300 group-hover:text-[#2356D8] transition"
                      >
                        <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

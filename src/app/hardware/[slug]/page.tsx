import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { hardwareProducts } from "@/data/hardware";
import { softwareProducts } from "@/data/software";
import SoftwareCard from "@/components/hardware/SoftwareCard";
import QuoteButton from "@/components/hardware/QuoteButton";

// ─── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return hardwareProducts.map((p) => ({ slug: p.slug }));
}

// ─── Icons ─────────────────────────────────────────────────────────────────────

function GpuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="5" width="14" height="10" rx="2" stroke="#4FC3F7" strokeWidth="1.5" />
      <rect x="6" y="8" width="8" height="4" rx="1" stroke="#4FC3F7" strokeWidth="1.2" />
      <line x1="5" y1="3" x2="5" y2="5" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="8" y1="3" x2="8" y2="5" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="11" y1="3" x2="11" y2="5" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="14" y1="3" x2="14" y2="5" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="5" y1="15" x2="5" y2="17" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="8" y1="15" x2="8" y2="17" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="11" y1="15" x2="11" y2="17" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="14" y1="15" x2="14" y2="17" stroke="#4FC3F7" strokeWidth="1.5" />
    </svg>
  );
}
function RamIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="7" width="16" height="8" rx="1.5" stroke="#4FC3F7" strokeWidth="1.5" />
      <rect x="5" y="9.5" width="2" height="3" rx="0.5" stroke="#4FC3F7" strokeWidth="1.2" />
      <rect x="9" y="9.5" width="2" height="3" rx="0.5" stroke="#4FC3F7" strokeWidth="1.2" />
      <rect x="13" y="9.5" width="2" height="3" rx="0.5" stroke="#4FC3F7" strokeWidth="1.2" />
      <line x1="6" y1="5" x2="6" y2="7" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="10" y1="5" x2="10" y2="7" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="14" y1="5" x2="14" y2="7" stroke="#4FC3F7" strokeWidth="1.5" />
    </svg>
  );
}
function BoltIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <path d="M11 2L4 11H10L9 18L16 9H10L11 2Z" stroke="#4FC3F7" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function NetworkIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="#4FC3F7" strokeWidth="1.5" />
      <path d="M10 3C10 3 7 6.5 7 10C7 13.5 10 17 10 17" stroke="#4FC3F7" strokeWidth="1.2" />
      <path d="M10 3C10 3 13 6.5 13 10C13 13.5 10 17 10 17" stroke="#4FC3F7" strokeWidth="1.2" />
      <line x1="3" y1="10" x2="17" y2="10" stroke="#4FC3F7" strokeWidth="1.2" />
    </svg>
  );
}
function StorageIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
      <ellipse cx="10" cy="7" rx="7" ry="2.8" stroke="#4FC3F7" strokeWidth="1.5" />
      <path d="M3 7v6c0 1.55 3.134 2.8 7 2.8s7-1.25 7-2.8V7" stroke="#4FC3F7" strokeWidth="1.5" />
      <line x1="3" y1="10" x2="17" y2="10" stroke="#4FC3F7" strokeWidth="1" strokeDasharray="2 1.5" />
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

// ─── Page ──────────────────────────────────────────────────────────────────────

export default async function HardwareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = hardwareProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  // Match software by shared tags (sorted by overlap count)
  const matched = softwareProducts
    .map((sw) => ({
      sw,
      score: sw.matchTags.filter((t) => product.matchTags.includes(t)).length,
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  // Show all matched, add remaining unmatched at end
  const unmatched = softwareProducts.filter(
    (sw) => !matched.some((m) => m.sw.id === sw.id)
  );
  const allSoftware = [
    ...matched.map((m) => m.sw),
    ...unmatched,
  ];

  return (
    <div className="min-h-screen bg-[#F3F5FB]">
      <Header />

      {/* ── Breadcrumb ── */}
      <div className="px-10 pt-8 pb-0 max-w-[1200px] mx-auto">
        <div className="flex items-center gap-2 text-[13px] text-gray-400">
          <Link href="/hardware" className="hover:text-[#2356D8] transition">
            Hardware
          </Link>
          <span>/</span>
          <span className="text-gray-600">{product.name}</span>
        </div>
      </div>

      {/* ── Hardware Detail Card ── */}
      <section className="px-10 pt-6 pb-12 max-w-[1200px] mx-auto">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Left: name + description + key specs */}
            <div className="flex-1">
              <span className="bg-blue-50 text-blue-700 text-[12px] font-medium px-3 py-1 rounded-full border border-blue-100">
                {product.category}
              </span>
              <h1 className="text-gray-900 text-[36px] font-bold mt-4 mb-1">
                {product.name}
              </h1>
              <p className="text-gray-400 text-[15px] mb-6">{product.brand}</p>
              <div
                className="text-gray-600 text-[15px] leading-relaxed mb-8 [&_strong]:font-semibold [&_strong]:text-gray-800 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_li]:text-gray-600 [&_em]:italic"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />

              {/* Quick specs */}
              <div className="flex flex-col gap-4">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="shrink-0"><SpecIcon type={spec.icon} /></div>
                    <div>
                      <span className="text-gray-800 text-[15px] font-semibold">{spec.main}</span>
                      <span className="text-gray-400 text-[13px] ml-2">{spec.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: full spec table + price */}
            <div className="lg:w-[380px] shrink-0">
              <p className="text-gray-400 text-[12px] font-semibold uppercase tracking-widest mb-4">
                Full Specifications
              </p>
              <div className="divide-y divide-gray-100">
                {product.fullSpecs.map((s) => (
                  <div key={s.label} className="flex justify-between py-2.5 gap-4">
                    <span className="text-gray-400 text-[13px] shrink-0">{s.label}</span>
                    <span className="text-gray-700 text-[13px] text-right font-medium">{s.value}</span>
                  </div>
                ))}
              </div>

              <QuoteButton price={product.price} hardwareSlug={product.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Software Recommendations ── */}
      <section className="px-10 pb-20 max-w-[1200px] mx-auto">
        <div className="mb-8">
          <h2 className="text-gray-900 text-[28px] font-bold mb-2">
            Compatible Software Solutions
          </h2>
          <p className="text-gray-500 text-[15px]">
            AISO-certified software partners that run optimally on{" "}
            <span className="text-[#2356D8] font-semibold">{product.name}</span>.
            Sorted by compatibility score.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {allSoftware.map((sw, i) => (
            <SoftwareCard key={sw.id} sw={sw} rank={i + 1} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

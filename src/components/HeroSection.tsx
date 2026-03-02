import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero-bg relative min-h-[540px] flex flex-col items-center justify-center text-center px-8 py-32 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-[52px] font-bold text-white leading-tight mb-5">
          Sovereignty is Your Strategy.
        </h1>
        <p className="text-[24px] font-semibold text-white/90 mb-14">
          Master 100% Data Control with 1/10 the AI Cost
        </p>
        <div className="flex gap-5 justify-center flex-wrap">
          <Link
            href="/hardware"
            className="bg-[#0e1e55]/80 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full text-[16px] font-medium hover:bg-[#1a2e6b] transition"
          >
            Find Your Hardware →
          </Link>
          <Link
            href="/software"
            className="bg-[#0e1e55]/80 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full text-[16px] font-medium hover:bg-[#1a2e6b] transition"
          >
            Find Your Software →
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function CTABanner() {
  return (
    <div
      className="rounded-3xl px-12 py-14 text-center"
      style={{
        background: "linear-gradient(135deg, #0d1b4b 0%, #1a2e7a 50%, #0d1b4b 100%)",
      }}
    >
      <h2 className="text-[28px] font-bold text-white mb-4">
        Ready to Build Your AI Infrastructure?
      </h2>
      <p className="text-[16px] font-semibold text-white/90 mb-10 max-w-xl mx-auto">
        Join hundreds of enterprises worldwide in deploying cutting-edge AI
        solutions.
      </p>
      <div className="flex gap-5 justify-center flex-wrap">
        <Link
          href="/hardware"
          className="bg-[#1e2e65]/70 border border-white/25 text-white px-8 py-4 rounded-full text-[15px] font-medium hover:bg-[#2a3e80] transition"
        >
          Find Your Hardware →
        </Link>
        <Link
          href="/software"
          className="bg-[#1e2e65]/70 border border-white/25 text-white px-8 py-4 rounded-full text-[15px] font-medium hover:bg-[#2a3e80] transition"
        >
          Find Your Software →
        </Link>
      </div>
    </div>
  );
}

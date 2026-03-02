import Link from "next/link";

function AisoLogo() {
  return (
    <span className="text-[28px] font-black text-[#2356D8] tracking-tight select-none">
      AISO
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#E8EAF0] px-10 py-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" aria-label="AISO">
          <AisoLogo />
        </Link>

        <p className="text-[14px] text-gray-500">
          © 2026 AISO Alliance. All rights reserved.
        </p>

        <nav className="flex items-center gap-0 text-[14px] text-gray-600">
          <Link href="/hardware" className="px-4 hover:text-[#2356D8] transition">
            Hardware
          </Link>
          <span className="text-gray-300">|</span>
          <Link href="/software" className="px-4 hover:text-[#2356D8] transition">
            Software
          </Link>
          <span className="text-gray-300">|</span>
          <Link href="/portal" className="px-4 hover:text-[#2356D8] transition">
            Portal
          </Link>
        </nav>
      </div>
    </footer>
  );
}

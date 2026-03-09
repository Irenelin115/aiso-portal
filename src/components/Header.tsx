"use client";

import { useState } from "react";
import Link from "next/link";
import LangSwitcher from "./LangSwitcher";
import ContactModal from "./ContactModal";

function AiLogo() {
  return (
    <svg width="44" height="40" viewBox="0 0 44 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stylized "AI" geometric logo */}
      <path d="M2 36L14 4H18L30 36H25L22 28H10L7 36H2Z" fill="white" />
      <path d="M12 24L16 12L20 24H12Z" fill="#2356D8" />
      <rect x="35" y="4" width="5" height="32" fill="white" />
      <rect x="33" y="4" width="9" height="4" fill="white" />
      <rect x="33" y="32" width="9" height="4" fill="white" />
    </svg>
  );
}

export default function Header() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <header className="bg-[#2356D8] px-10 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-14">
          <Link href="/" aria-label="AISO Home">
            <AiLogo />
          </Link>
          <nav className="flex gap-10">
            <Link href="/" className="text-white text-[15px] font-medium hover:text-blue-200 transition">
              Home
            </Link>
            <Link href="/hardware" className="text-white text-[15px] font-medium hover:text-blue-200 transition">
              Hardware
            </Link>
            <Link href="/software" className="text-white text-[15px] font-medium hover:text-blue-200 transition">
              Software
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-8">
          <button
            onClick={() => setContactOpen(true)}
            className="text-white text-[15px] font-medium hover:text-blue-200 transition"
          >
            Contact AISO
          </button>
          <Link
            href="/login"
            className="border border-white text-white px-6 py-2 rounded-full text-[15px] font-medium hover:bg-white hover:text-[#2356D8] transition"
          >
            Log In
          </Link>
          <LangSwitcher />
        </div>
      </header>

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </>
  );
}

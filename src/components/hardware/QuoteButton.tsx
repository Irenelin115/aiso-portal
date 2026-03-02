"use client";

import { useState } from "react";
import QuoteModal from "./QuoteModal";

type Props = {
  price: string;
  hardwareSlug: string;
};

export default function QuoteButton({ price, hardwareSlug }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="mt-6 pt-6 border-t border-gray-100">
        <p className="text-[#2356D8] text-[24px] font-bold mb-4">{price}</p>
        <button
          onClick={() => setOpen(true)}
          className="w-full bg-[#2356D8] text-white py-3.5 rounded-xl text-[15px] font-semibold hover:bg-[#1d4abf] transition shadow-md"
        >
          Request Enterprise Quote
        </button>
      </div>

      <QuoteModal
        isOpen={open}
        onClose={() => setOpen(false)}
        defaultHardwareSlug={hardwareSlug}
      />
    </>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  cardImage: string;
  galleryImages: string[];
  productName: string;
  brand: string;
};

export default function HardwareImageGallery({ cardImage, galleryImages, productName, brand }: Props) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      {/* Thumbnail — click to open gallery */}
      <div
        className="mt-6 w-full rounded-xl overflow-hidden bg-gray-50 border border-gray-100 cursor-pointer hover:border-blue-200 hover:shadow-md transition group"
        onClick={() => { setActiveIndex(0); setOpen(true); }}
      >
        <Image
          src={cardImage}
          alt={productName}
          width={600}
          height={360}
          className="w-full object-contain max-h-[300px] group-hover:scale-[1.02] transition-transform duration-300"
        />
        <p className="text-center text-gray-400 text-[12px] py-2">Click to view all photos</p>
      </div>

      {/* Gallery Modal */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-2xl w-[90vw] max-w-[1100px] max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-4 border-b border-gray-100 shrink-0">
              <span className="text-gray-800 text-[18px] font-bold">{brand}</span>
              <span className="text-[#2356D8] text-[18px] font-bold">{productName}</span>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 text-2xl transition"
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="flex flex-1 overflow-hidden">
              {/* Thumbnail strip */}
              <div className="w-[160px] shrink-0 border-r border-gray-100 flex flex-col overflow-y-auto p-3 gap-2">
                {galleryImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`border-2 rounded-lg overflow-hidden shrink-0 transition ${
                      i === activeIndex ? "border-[#2356D8]" : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${productName} ${i + 1}`}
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
                  src={galleryImages[activeIndex]}
                  alt={productName}
                  width={800}
                  height={600}
                  className="max-w-full max-h-full object-contain"
                />
                {activeIndex > 0 && (
                  <button
                    onClick={() => setActiveIndex(activeIndex - 1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 shadow-sm text-xl transition"
                  >
                    ‹
                  </button>
                )}
                {activeIndex < galleryImages.length - 1 && (
                  <button
                    onClick={() => setActiveIndex(activeIndex + 1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-100 shadow-sm text-xl transition"
                  >
                    ›
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

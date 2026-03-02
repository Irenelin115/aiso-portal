const partnersRow1 = [
  { name: "PHISON", style: "font-black text-[22px] tracking-wider" },
  { name: "intel.", style: "font-light text-[22px] tracking-tight" },
  { name: "TPI SOFTWARE", style: "font-bold text-[16px] tracking-wide" },
  { name: "◀KDAN", style: "font-bold text-[18px] tracking-wide" },
  { name: "Gogolook", style: "font-light text-[20px] tracking-tight" },
  { name: "THINKTRON", style: "font-medium text-[14px] tracking-widest" },
];

const partnersRow2 = [
  { name: "◀ WEBA", style: "font-bold text-[18px] tracking-wide" },
  { name: "Grandsys 德鴻科技", style: "font-normal text-[14px]" },
  { name: "CyberLink", style: "font-medium text-[18px] italic" },
  { name: "PERFECT", style: "font-light text-[20px] tracking-widest" },
  { name: "寶碩集團 APEX GROUP", style: "font-semibold text-[13px]" },
  { name: "豐康科技 FONGCON CO., LTD.", style: "font-semibold text-[11px]" },
];

export default function PartnersSection() {
  return (
    <section className="partners-bg px-10 py-16">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-[18px] font-semibold text-[#2356D8] mb-12">
          12+ leading global brands included.
        </p>

        {/* Row 1 */}
        <div className="flex items-center justify-between gap-6 mb-10 flex-wrap">
          {partnersRow1.map((partner) => (
            <span
              key={partner.name}
              className={`text-gray-800 ${partner.style} opacity-80 hover:opacity-100 transition cursor-default`}
            >
              {partner.name}
            </span>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex items-center justify-between gap-6 flex-wrap">
          {partnersRow2.map((partner) => (
            <span
              key={partner.name}
              className={`text-gray-800 ${partner.style} opacity-80 hover:opacity-100 transition cursor-default`}
            >
              {partner.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

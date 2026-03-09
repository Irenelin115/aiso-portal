"use client";

import { useState } from "react";
import { type HardwareProduct } from "@/data/hardware";
import { type SoftwareProduct } from "@/data/software";

type Props = {
  initial: (HardwareProduct & { active: boolean }) | null;
  softwareOptions: (SoftwareProduct & { active: boolean })[];
  onSave: (data: HardwareProduct & { active: boolean }) => void;
  onCancel: () => void;
};

const categories = [
  "High-Performance AI Server",
  "Professional AI Server",
  "Edge Computing",
  "AI Workstation",
];

const categoryTypeMap: Record<string, string> = {
  "High-Performance AI Server": "server",
  "Professional AI Server": "server",
  "Edge Computing": "edge",
  "AI Workstation": "workstation",
};

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const inputCls =
  "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#2356D8] focus:bg-white focus:ring-2 focus:ring-blue-50 transition";
const labelCls = "block text-gray-600 text-[13px] font-medium mb-1.5";

type QuickSpec = {
  icon: "gpu" | "ram" | "bolt" | "network" | "storage";
  label: string;
  main: string;
  sub: string;
};

const ICON_OPTIONS: { value: QuickSpec["icon"]; label: string }[] = [
  { value: "gpu", label: "GPU" },
  { value: "ram", label: "RAM" },
  { value: "bolt", label: "AI 效能 ⚡" },
  { value: "network", label: "網路" },
  { value: "storage", label: "儲存" },
];

const ICON_DEFAULT_LABEL: Record<string, string> = {
  gpu: "GPU 規格",
  ram: "RAM / 儲存",
  bolt: "AI 效能",
  network: "網路頻寬",
  storage: "儲存空間",
};

export default function HardwareForm({ initial, softwareOptions, onSave, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [brand, setBrand] = useState(initial?.brand ?? "");
  const [category, setCategory] = useState(initial?.category ?? categories[0]);
  const [description, setDescription] = useState(initial?.description ?? "");
  const [price, setPrice] = useState(initial?.price ?? "");
  const [active, setActive] = useState(initial?.active ?? true);

  // Quick specs (dynamic)
  const [quickSpecs, setQuickSpecs] = useState<QuickSpec[]>(() => {
    if (initial?.specs?.length) {
      return initial.specs.map((s) => ({
        icon: s.icon,
        label: ICON_DEFAULT_LABEL[s.icon] ?? s.icon,
        main: s.main,
        sub: s.sub,
      }));
    }
    return [
      { icon: "gpu", label: "GPU 規格", main: "", sub: "" },
      { icon: "ram", label: "RAM / 儲存", main: "", sub: "" },
      { icon: "bolt", label: "AI 效能", main: "", sub: "" },
    ];
  });

  // Full specs (dynamic key-value)
  const [fullSpecs, setFullSpecs] = useState<{ label: string; value: string }[]>(
    initial?.fullSpecs ?? [{ label: "", value: "" }]
  );

  // Best For tags
  const [bestForInput, setBestForInput] = useState("");
  const [bestFor, setBestFor] = useState<string[]>(initial?.bestFor ?? []);

  // Match tags
  const [matchTagInput, setMatchTagInput] = useState("");
  const [matchTags, setMatchTags] = useState<string[]>(initial?.matchTags ?? []);

  // Recommended software (stored as selected software IDs, mapped from matchTags logic)
  const [selectedSw, setSelectedSw] = useState<string[]>(() => {
    if (!initial) return [];
    return softwareOptions
      .filter((sw) => sw.matchTags.some((t) => initial.matchTags.includes(t)))
      .map((sw) => sw.id);
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // ── Quick specs helpers ──

  function addQuickSpec() {
    setQuickSpecs((prev) => [...prev, { icon: "gpu", label: "GPU 規格", main: "", sub: "" }]);
  }

  function removeQuickSpec(i: number) {
    setQuickSpecs((prev) => prev.filter((_, idx) => idx !== i));
  }

  function updateQuickSpec(i: number, key: keyof QuickSpec, val: string) {
    setQuickSpecs((prev) => prev.map((s, idx) => {
      if (idx !== i) return s;
      const updated = { ...s, [key]: val };
      // auto-update label when icon changes if it still matches the old default
      if (key === "icon" && s.label === ICON_DEFAULT_LABEL[s.icon]) {
        updated.label = ICON_DEFAULT_LABEL[val] ?? val;
      }
      return updated;
    }));
  }

  // ── Full specs helpers ──

  function addSpec() {
    setFullSpecs((prev) => [...prev, { label: "", value: "" }]);
  }

  function removeSpec(i: number) {
    setFullSpecs((prev) => prev.filter((_, idx) => idx !== i));
  }

  function updateSpec(i: number, key: "label" | "value", val: string) {
    setFullSpecs((prev) => prev.map((s, idx) => idx === i ? { ...s, [key]: val } : s));
  }

  // ── Best For helpers ──

  function addBestFor() {
    const v = bestForInput.trim();
    if (v && !bestFor.includes(v)) setBestFor((prev) => [...prev, v]);
    setBestForInput("");
  }

  function removeBestFor(tag: string) {
    setBestFor((prev) => prev.filter((t) => t !== tag));
  }

  // ── Match tags helpers ──

  function addMatchTag() {
    const v = matchTagInput.trim().toLowerCase();
    if (v && !matchTags.includes(v)) setMatchTags((prev) => [...prev, v]);
    setMatchTagInput("");
  }

  function removeMatchTag(tag: string) {
    setMatchTags((prev) => prev.filter((t) => t !== tag));
  }

  // ── Software selection ──

  function toggleSw(id: string) {
    setSelectedSw((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  // ── Validate & save ──

  function handleSave() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "必填";
    if (!brand.trim()) errs.brand = "必填";
    if (!price.trim()) errs.price = "必填";
    const validQuickSpecs = quickSpecs.filter((s) => s.main.trim());
    if (validQuickSpecs.length === 0) errs.quickSpecs = "至少填寫一筆快速規格";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Merge selected software match tags into hardware matchTags
    const swMatchTags = softwareOptions
      .filter((sw) => selectedSw.includes(sw.id))
      .flatMap((sw) => sw.matchTags);
    const mergedTags = Array.from(new Set([...matchTags, ...swMatchTags]));

    const slug = initial?.slug ?? slugify(name);

    onSave({
      slug,
      name: name.trim(),
      brand: brand.trim(),
      category,
      categoryType: categoryTypeMap[category] ?? "server",
      description: description.trim(),
      price: price.trim(),
      active,
      specs: validQuickSpecs.map((s) => ({ icon: s.icon, main: s.main.trim(), sub: s.sub.trim() })),
      fullSpecs: fullSpecs.filter((s) => s.label && s.value),
      bestFor,
      extraCount: Math.max(0, bestFor.length - 3),
      matchTags: mergedTags,
      optionalSoftwareIds: selectedSw,
    });
  }

  return (
    <div className="px-7 py-6 flex flex-col gap-7">

      {/* ── 基本資訊 ── */}
      <section>
        <SectionTitle step="1" label="基本資訊" />
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={labelCls}>產品名稱 <Req /></label>
            <input className={`${inputCls} ${errors.name ? "border-red-300" : ""}`}
              placeholder="aiDAPTIV Server 8x A6000"
              value={name} onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }} />
            {errors.name && <Err msg={errors.name} />}
          </div>
          <div>
            <label className={labelCls}>品牌 <Req /></label>
            <input className={`${inputCls} ${errors.brand ? "border-red-300" : ""}`}
              placeholder="MSI / AISO Alliance"
              value={brand} onChange={(e) => { setBrand(e.target.value); setErrors((p) => ({ ...p, brand: "" })); }} />
            {errors.brand && <Err msg={errors.brand} />}
          </div>
          <div>
            <label className={labelCls}>類別</label>
            <select className={inputCls} value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className={labelCls}>
              產品說明
              <span className="text-gray-400 font-normal ml-1">（支援 HTML）</span>
            </label>
            <textarea className={`${inputCls} resize-y font-mono text-[13px]`} rows={5}
              placeholder={"描述此硬體的核心優勢與適用場景...\n支援 HTML 標籤，例如：\n<strong>重點文字</strong>、<em>斜體</em>、<br>換行\n<ul><li>條列項目一</li><li>條列項目二</li></ul>"}
              value={description} onChange={(e) => setDescription(e.target.value)} />
            <div className="flex gap-2 mt-1.5 flex-wrap">
              {[
                { label: "<strong>", insert: "<strong></strong>" },
                { label: "<em>", insert: "<em></em>" },
                { label: "<br>", insert: "<br>" },
                { label: "<ul><li>", insert: "<ul>\n  <li></li>\n</ul>" },
              ].map(({ label, insert }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setDescription((prev) => prev + insert)}
                  className="text-[11px] font-mono px-2 py-0.5 bg-gray-100 text-gray-500 rounded hover:bg-blue-50 hover:text-blue-600 transition"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={labelCls}>定價 <Req /></label>
            <input className={`${inputCls} ${errors.price ? "border-red-300" : ""}`}
              placeholder="Enterprise Quote / $25,000 - $35,000"
              value={price} onChange={(e) => { setPrice(e.target.value); setErrors((p) => ({ ...p, price: "" })); }} />
            {errors.price && <Err msg={errors.price} />}
          </div>
          <div className="flex items-center gap-3 pt-6">
            <Toggle checked={active} onChange={setActive} />
            <span className="text-gray-600 text-[14px]">{active ? "已上架" : "未上架"}</span>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 快速規格 ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <SectionTitle step="2" label="快速規格" noMargin />
          <button onClick={addQuickSpec}
            className="text-[#2356D8] text-[13px] font-medium hover:underline flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
            新增項目
          </button>
        </div>
        {errors.quickSpecs && <Err msg={errors.quickSpecs} />}
        <div className="flex flex-col gap-3">
          {quickSpecs.map((spec, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex flex-col gap-3">
              <div className="flex gap-2 items-end">
                <div className="w-36 shrink-0">
                  <label className={labelCls}>圖示類型</label>
                  <select
                    className={inputCls}
                    value={spec.icon}
                    onChange={(e) => updateQuickSpec(i, "icon", e.target.value)}
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <label className={labelCls}>標題名稱</label>
                  <input className={inputCls}
                    placeholder="如：GPU 規格 / AI 效能"
                    value={spec.label}
                    onChange={(e) => updateQuickSpec(i, "label", e.target.value)} />
                </div>
                {quickSpecs.length > 1 && (
                  <button onClick={() => removeQuickSpec(i)}
                    className="text-gray-300 hover:text-red-400 transition shrink-0 pb-3">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </button>
                )}
              </div>
              <div className="flex gap-2">
                <input className={inputCls}
                  placeholder="主要數值（如 8x NVIDIA A6000）"
                  value={spec.main}
                  onChange={(e) => updateQuickSpec(i, "main", e.target.value)} />
                <input className={inputCls}
                  placeholder="副說明（如 384GB Total VRAM）"
                  value={spec.sub}
                  onChange={(e) => updateQuickSpec(i, "sub", e.target.value)} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 完整規格表 ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <SectionTitle step="3" label="完整規格表" noMargin />
          <button onClick={addSpec} className="text-[#2356D8] text-[13px] font-medium hover:underline flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
            新增規格列
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {fullSpecs.map((spec, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input className={`${inputCls} w-1/3`} placeholder="規格名稱（如 GPU）"
                value={spec.label} onChange={(e) => updateSpec(i, "label", e.target.value)} />
              <input className={`${inputCls} flex-1`} placeholder="規格值（如 8x NVIDIA RTX A6000）"
                value={spec.value} onChange={(e) => updateSpec(i, "value", e.target.value)} />
              <button onClick={() => removeSpec(i)} className="text-gray-300 hover:text-red-400 transition shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── Best For ── */}
      <section>
        <SectionTitle step="4" label="Best For 標籤" />
        <div className="flex gap-2 mb-3">
          <input className={inputCls} placeholder="新增使用場景（按 Enter）"
            value={bestForInput}
            onChange={(e) => setBestForInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addBestFor())} />
          <button onClick={addBestFor}
            className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-[13px] font-medium hover:bg-gray-200 transition shrink-0">
            新增
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {bestFor.map((tag) => (
            <span key={tag} className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-[13px] px-3 py-1.5 rounded-full border border-blue-100">
              {tag}
              <button onClick={() => removeBestFor(tag)} className="hover:text-red-500 transition">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 2L8 8M8 2L2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </span>
          ))}
          {bestFor.length === 0 && <span className="text-gray-400 text-[13px]">尚未新增標籤</span>}
        </div>
      </section>

      <Divider />

      {/* ── 推薦軟體方案 ── */}
      <section>
        <SectionTitle step="5" label="推薦軟體方案" />
        <p className="text-gray-400 text-[13px] mb-4">勾選適配此硬體的軟體產品，將顯示在詳情頁「Compatible Software Solutions」中。</p>
        <div className="flex flex-col gap-2">
          {softwareOptions.map((sw) => {
            const checked = selectedSw.includes(sw.id);
            return (
              <label key={sw.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition ${
                  checked ? "border-[#2356D8] bg-blue-50" : "border-gray-200 hover:border-blue-200 hover:bg-gray-50"
                }`}
                onClick={() => toggleSw(sw.id)}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border-2 transition ${
                  checked ? "bg-[#2356D8] border-[#2356D8]" : "border-gray-300"
                }`}>
                  {checked && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0"
                  style={{ backgroundColor: sw.logoColor + "18", color: sw.logoColor }}
                >
                  {sw.logoText.slice(0, 3)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-800 text-[14px] font-semibold">{sw.productName}</p>
                  <p className="text-gray-400 text-[12px] truncate">{sw.vendor} · {sw.tagline}</p>
                </div>
                <div className="flex flex-wrap gap-1 shrink-0">
                  {sw.industries.slice(0, 2).map((ind) => (
                    <span key={ind} className="text-[11px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{ind}</span>
                  ))}
                </div>
              </label>
            );
          })}
        </div>
      </section>

      <Divider />

      {/* ── Match Tags (進階) ── */}
      <section>
        <SectionTitle step="6" label="Match Tags（進階）" />
        <p className="text-gray-400 text-[13px] mb-3">用於演算法自動配對，推薦軟體已自動帶入相關 tags。</p>
        <div className="flex gap-2 mb-3">
          <input className={inputCls} placeholder="新增 tag（如 nlp, vision, finance...）"
            value={matchTagInput}
            onChange={(e) => setMatchTagInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addMatchTag())} />
          <button onClick={addMatchTag}
            className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-[13px] font-medium hover:bg-gray-200 transition shrink-0">
            新增
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {matchTags.map((tag) => (
            <span key={tag} className="flex items-center gap-1.5 bg-gray-100 text-gray-600 text-[12px] px-3 py-1 rounded-full font-mono">
              {tag}
              <button onClick={() => removeMatchTag(tag)} className="hover:text-red-500 transition">
                <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M2 2L8 8M8 2L2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* ── Actions ── */}
      <div className="flex gap-3 pt-2 pb-6">
        <button onClick={handleSave}
          className="flex-1 bg-[#2356D8] text-white py-3.5 rounded-xl text-[15px] font-bold hover:bg-[#1d4abf] transition shadow-md">
          儲存
        </button>
        <button onClick={onCancel}
          className="px-6 py-3.5 border border-gray-200 text-gray-500 rounded-xl text-[15px] font-medium hover:bg-gray-50 transition">
          取消
        </button>
      </div>
    </div>
  );
}

// ── Shared sub-components ──────────────────────────────────────────────────────

function SectionTitle({ step, label, noMargin }: { step: string; label: string; noMargin?: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${noMargin ? "" : "mb-4"}`}>
      <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
        {step}
      </span>
      <p className="text-gray-900 text-[15px] font-bold">{label}</p>
    </div>
  );
}

function Divider() {
  return <div className="border-t border-gray-100" />;
}

function Req() {
  return <span className="text-red-500">*</span>;
}

function Err({ msg }: { msg: string }) {
  return <p className="text-red-500 text-[12px] mt-1">{msg}</p>;
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors ${checked ? "bg-[#2356D8]" : "bg-gray-200"}`}
    >
      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );
}

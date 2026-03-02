"use client";

import { useState } from "react";
import { type SoftwareProduct } from "@/data/software";

type Props = {
  initial: (SoftwareProduct & { active: boolean }) | null;
  onSave: (data: SoftwareProduct & { active: boolean }) => void;
  onCancel: () => void;
};

const PRESET_COLORS = [
  "#2356D8", "#7C3AED", "#10B981", "#F59E0B",
  "#EC4899", "#0EA5E9", "#14B8A6", "#6366F1",
  "#EF4444", "#F97316",
];

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const inputCls =
  "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#2356D8] focus:bg-white focus:ring-2 focus:ring-blue-50 transition";
const labelCls = "block text-gray-600 text-[13px] font-medium mb-1.5";

export default function SoftwareForm({ initial, onSave, onCancel }: Props) {
  const [vendor, setVendor] = useState(initial?.vendor ?? "");
  const [productName, setProductName] = useState(initial?.productName ?? "");
  const [tagline, setTagline] = useState(initial?.tagline ?? "");
  const [logoText, setLogoText] = useState(initial?.logoText ?? "");
  const [logoColor, setLogoColor] = useState(initial?.logoColor ?? "#2356D8");
  const [active, setActive] = useState(initial?.active ?? true);

  // Key Features (dynamic list)
  const [features, setFeatures] = useState<string[]>(initial?.keyFeatures ?? [""]);

  // Industries (dynamic tags)
  const [indInput, setIndInput] = useState("");
  const [industries, setIndustries] = useState<string[]>(initial?.industries ?? []);

  // Match Tags
  const [tagInput, setTagInput] = useState("");
  const [matchTags, setMatchTags] = useState<string[]>(initial?.matchTags ?? []);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // ── Feature list helpers ──

  function addFeature() {
    setFeatures((prev) => [...prev, ""]);
  }

  function removeFeature(i: number) {
    setFeatures((prev) => prev.filter((_, idx) => idx !== i));
  }

  function updateFeature(i: number, val: string) {
    setFeatures((prev) => prev.map((f, idx) => idx === i ? val : f));
  }

  // ── Industry tags ──

  function addIndustry() {
    const v = indInput.trim();
    if (v && !industries.includes(v)) setIndustries((prev) => [...prev, v]);
    setIndInput("");
  }

  function removeIndustry(tag: string) {
    setIndustries((prev) => prev.filter((t) => t !== tag));
  }

  // ── Match tags ──

  function addMatchTag() {
    const v = tagInput.trim().toLowerCase();
    if (v && !matchTags.includes(v)) setMatchTags((prev) => [...prev, v]);
    setTagInput("");
  }

  function removeMatchTag(tag: string) {
    setMatchTags((prev) => prev.filter((t) => t !== tag));
  }

  // ── Validate & save ──

  function handleSave() {
    const errs: Record<string, string> = {};
    if (!vendor.trim()) errs.vendor = "必填";
    if (!productName.trim()) errs.productName = "必填";
    if (!tagline.trim()) errs.tagline = "必填";
    if (!logoText.trim()) errs.logoText = "必填";
    const validFeatures = features.filter((f) => f.trim());
    if (validFeatures.length === 0) errs.features = "至少填寫一項 Key Feature";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const id = initial?.id ?? slugify(productName);
    onSave({
      id,
      vendor: vendor.trim(),
      productName: productName.trim(),
      tagline: tagline.trim(),
      logoText: logoText.trim().toUpperCase(),
      logoColor,
      keyFeatures: validFeatures,
      industries,
      matchTags,
      active,
    });
  }

  // Logo preview
  const previewLogoText = logoText.trim().slice(0, 4).toUpperCase() || "LOGO";

  return (
    <div className="px-7 py-6 flex flex-col gap-7">

      {/* ── 廠商 & 產品資訊 ── */}
      <section>
        <SectionTitle step="1" label="廠商 & 產品資訊" />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>廠商名稱 <Req /></label>
            <input className={`${inputCls} ${errors.vendor ? "border-red-300" : ""}`}
              placeholder="TPIsoftware / CyberLink"
              value={vendor} onChange={(e) => { setVendor(e.target.value); setErrors((p) => ({ ...p, vendor: "" })); }} />
            {errors.vendor && <Err msg={errors.vendor} />}
          </div>
          <div>
            <label className={labelCls}>產品名稱 <Req /></label>
            <input className={`${inputCls} ${errors.productName ? "border-red-300" : ""}`}
              placeholder="SysTalk.VIKI / DigiRunner"
              value={productName} onChange={(e) => { setProductName(e.target.value); setErrors((p) => ({ ...p, productName: "" })); }} />
            {errors.productName && <Err msg={errors.productName} />}
          </div>
          <div className="col-span-2">
            <label className={labelCls}>產品 Tagline <Req /></label>
            <input className={`${inputCls} ${errors.tagline ? "border-red-300" : ""}`}
              placeholder="一句話說明產品定位與核心價值"
              value={tagline} onChange={(e) => { setTagline(e.target.value); setErrors((p) => ({ ...p, tagline: "" })); }} />
            {errors.tagline && <Err msg={errors.tagline} />}
          </div>
          <div className="flex items-center gap-3 pt-6">
            <Toggle checked={active} onChange={setActive} />
            <span className="text-gray-600 text-[14px]">{active ? "已上架" : "未上架"}</span>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── Logo 設定 ── */}
      <section>
        <SectionTitle step="2" label="Logo 設定" />
        <div className="flex gap-6 items-start">
          {/* Preview */}
          <div className="shrink-0 flex flex-col items-center gap-2">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-[13px] font-black"
              style={{ backgroundColor: logoColor + "20", border: `2px solid ${logoColor}40`, color: logoColor }}
            >
              {previewLogoText}
            </div>
            <span className="text-gray-400 text-[11px]">預覽</span>
          </div>

          <div className="flex-1 flex flex-col gap-4">
            <div>
              <label className={labelCls}>Logo 文字 <Req /></label>
              <input className={`${inputCls} ${errors.logoText ? "border-red-300" : ""}`}
                placeholder="VIKI / DGR / TPI"
                maxLength={8}
                value={logoText} onChange={(e) => { setLogoText(e.target.value); setErrors((p) => ({ ...p, logoText: "" })); }} />
              {errors.logoText && <Err msg={errors.logoText} />}
            </div>

            <div>
              <label className={labelCls}>品牌主色</label>
              <div className="flex gap-2 flex-wrap">
                {PRESET_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setLogoColor(c)}
                    className="w-8 h-8 rounded-lg transition"
                    style={{
                      backgroundColor: c,
                      outline: logoColor === c ? `3px solid ${c}` : "none",
                      outlineOffset: "2px",
                    }}
                  />
                ))}
                <input
                  type="color"
                  value={logoColor}
                  onChange={(e) => setLogoColor(e.target.value)}
                  className="w-8 h-8 rounded-lg border border-gray-200 cursor-pointer"
                  title="自訂顏色"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── Key Features ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <SectionTitle step="3" label="Key Features" noMargin />
          <button onClick={addFeature}
            className="text-[#2356D8] text-[13px] font-medium hover:underline flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
            新增項目
          </button>
        </div>
        {errors.features && <Err msg={errors.features} />}
        <div className="flex flex-col gap-3">
          {features.map((f, i) => (
            <div key={i} className="flex gap-2 items-center">
              <span className="w-5 h-5 rounded-full bg-gray-100 text-gray-400 text-[11px] font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <input
                className={inputCls}
                placeholder={`Feature ${i + 1}（如：地端部署結合 RAG 與知識圖譜）`}
                value={f}
                onChange={(e) => updateFeature(i, e.target.value)}
              />
              {features.length > 1 && (
                <button onClick={() => removeFeature(i)} className="text-gray-300 hover:text-red-400 transition shrink-0">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 適用產業 ── */}
      <section>
        <SectionTitle step="4" label="適用產業" />
        <div className="flex gap-2 mb-3">
          <input className={inputCls} placeholder="新增產業（按 Enter，如：金融服務、製造業）"
            value={indInput}
            onChange={(e) => setIndInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addIndustry())} />
          <button onClick={addIndustry}
            className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-[13px] font-medium hover:bg-gray-200 transition shrink-0">
            新增
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {industries.map((ind) => (
            <span key={ind}
              className="flex items-center gap-1.5 text-[13px] px-3 py-1.5 rounded-full border"
              style={{ backgroundColor: logoColor + "12", color: logoColor, borderColor: logoColor + "30" }}
            >
              {ind}
              <button onClick={() => removeIndustry(ind)} className="hover:opacity-60 transition">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 2L8 8M8 2L2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </span>
          ))}
          {industries.length === 0 && <span className="text-gray-400 text-[13px]">尚未新增產業</span>}
        </div>
      </section>

      <Divider />

      {/* ── Match Tags ── */}
      <section>
        <SectionTitle step="5" label="Match Tags（配對用）" />
        <p className="text-gray-400 text-[13px] mb-3">用於演算法自動配對硬體，填寫越精準配對效果越好。</p>
        <div className="flex gap-2 mb-3">
          <input className={inputCls} placeholder="如：nlp, finance, vision, edge..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addMatchTag())} />
          <button onClick={addMatchTag}
            className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-[13px] font-medium hover:bg-gray-200 transition shrink-0">
            新增
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {matchTags.map((tag) => (
            <span key={tag}
              className="flex items-center gap-1.5 bg-gray-100 text-gray-600 text-[12px] px-3 py-1 rounded-full font-mono">
              {tag}
              <button onClick={() => removeMatchTag(tag)} className="hover:text-red-500 transition">
                <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><path d="M2 2L8 8M8 2L2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </span>
          ))}
          {matchTags.length === 0 && <span className="text-gray-400 text-[13px]">尚未新增 tags</span>}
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

function Divider() { return <div className="border-t border-gray-100" />; }
function Req() { return <span className="text-red-500">*</span>; }
function Err({ msg }: { msg: string }) { return <p className="text-red-500 text-[12px] mt-1">{msg}</p>; }

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors ${checked ? "bg-[#2356D8]" : "bg-gray-200"}`}>
      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );
}

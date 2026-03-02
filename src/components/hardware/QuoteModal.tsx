"use client";

import { useState, useEffect } from "react";
import { hardwareProducts } from "@/data/hardware";
import { softwareProducts } from "@/data/software";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  defaultHardwareSlug?: string;
};

const industries = [
  "金融 / 銀行 / 保險",
  "製造 / 半導體",
  "醫療 / 生技",
  "零售 / 電商",
  "政府 / 公家機關",
  "電信 / 科技",
  "教育",
  "其他",
];

const companySizes = ["1–49 人", "50–199 人", "200–999 人", "1,000 人以上"];

const budgetRanges = [
  "< USD 10,000",
  "USD 10,000 – 50,000",
  "USD 50,000 – 200,000",
  "USD 200,000 以上",
  "尚未確定",
];

type FormData = {
  companyName: string;
  companySize: string;
  industry: string;
  contactName: string;
  jobTitle: string;
  email: string;
  phone: string;
  hardwareSlug: string;
  softwareIds: string[];
  budget: string;
  notes: string;
};

const empty: FormData = {
  companyName: "",
  companySize: "",
  industry: "",
  contactName: "",
  jobTitle: "",
  email: "",
  phone: "",
  hardwareSlug: "",
  softwareIds: [],
  budget: "",
  notes: "",
};

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
      <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CheckCircle() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="32" fill="#EFF6FF" />
      <circle cx="32" cy="32" r="22" fill="#DBEAFE" />
      <circle cx="32" cy="32" r="14" fill="#2356D8" />
      <path d="M25 32L30 37L40 27" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function QuoteModal({ isOpen, onClose, defaultHardwareSlug }: Props) {
  const [form, setForm] = useState<FormData>({ ...empty, hardwareSlug: defaultHardwareSlug ?? "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm({ ...empty, hardwareSlug: defaultHardwareSlug ?? "" });
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, defaultHardwareSlug]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function toggleSoftware(id: string) {
    setForm((f) => ({
      ...f,
      softwareIds: f.softwareIds.includes(id)
        ? f.softwareIds.filter((s) => s !== id)
        : [...f.softwareIds, id],
    }));
  }

  function validate() {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.companyName.trim()) e.companyName = "必填";
    if (!form.companySize) e.companySize = "請選擇";
    if (!form.industry) e.industry = "請選擇";
    if (!form.contactName.trim()) e.contactName = "必填";
    if (!form.email.trim()) e.email = "必填";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Email 格式不正確";
    if (!form.phone.trim()) e.phone = "必填";
    if (!form.hardwareSlug) e.hardwareSlug = "請選擇硬體方案";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  const inputCls =
    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-[14px] placeholder:text-gray-400 focus:outline-none focus:border-[#2356D8] focus:bg-white focus:ring-2 focus:ring-blue-50 transition";
  const selectCls =
    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-[14px] focus:outline-none focus:border-[#2356D8] focus:bg-white focus:ring-2 focus:ring-blue-50 transition appearance-none";
  const labelCls = "block text-gray-600 text-[13px] font-medium mb-1.5";
  const errCls = "text-red-500 text-[12px] mt-1";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">

        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-5 flex items-center justify-between z-10">
          <div>
            <h2 className="text-gray-900 text-[20px] font-bold">Request Enterprise Quote</h2>
            <p className="text-gray-500 text-[13px] mt-0.5">
              填寫以下資料，AISO 顧問將於 2 個工作日內與您聯繫
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition p-2 rounded-lg hover:bg-gray-100"
          >
            <XIcon />
          </button>
        </div>

        {submitted ? (
          /* ── Success State ── */
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
            <CheckCircle />
            <h3 className="text-gray-900 text-[22px] font-bold mt-6 mb-3">
              報價需求已送出！
            </h3>
            <p className="text-gray-500 text-[15px] leading-relaxed max-w-md">
              感謝您對 AISO 的興趣。我們的專業顧問將於{" "}
              <span className="text-[#2356D8] font-semibold">2 個工作日內</span>{" "}
              透過您留下的 Email 或電話主動與您聯繫，為您規劃最適合的軟硬整合方案。
            </p>
            <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 text-left w-full max-w-sm">
              <p className="text-gray-400 text-[12px] uppercase tracking-wide mb-3 font-medium">
                您的聯絡資訊
              </p>
              <p className="text-gray-900 text-[14px] font-semibold">{form.contactName}</p>
              <p className="text-gray-500 text-[13px]">{form.email}</p>
              <p className="text-gray-500 text-[13px]">{form.companyName}</p>
            </div>

            {/* Upsell: create account */}
            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl px-6 py-5 w-full max-w-sm text-left">
              <p className="text-gray-800 text-[14px] font-semibold mb-1">
                想追蹤報價進度？
              </p>
              <p className="text-gray-500 text-[13px] leading-relaxed mb-4">
                建立免費企業帳號，在會員後台查看所有報價記錄與方案進度，隨時掌握 AISO 顧問回覆狀態。
              </p>
              <a
                href="/login?tab=register"
                className="block w-full text-center bg-[#2356D8] text-white py-2.5 rounded-xl text-[14px] font-semibold hover:bg-[#1d4abf] transition"
                onClick={onClose}
              >
                建立企業帳號 →
              </a>
            </div>

            <button
              onClick={onClose}
              className="mt-3 text-gray-400 text-[14px] hover:text-gray-600 transition"
            >
              先不用，關閉
            </button>
          </div>
        ) : (
          /* ── Form ── */
          <form onSubmit={handleSubmit} noValidate className="px-8 py-7 flex flex-col gap-7">

            {/* Section label helper */}
            {/* ── 公司資訊 ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">1</span>
                <p className="text-gray-900 text-[15px] font-bold">公司資訊</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className={labelCls}>公司名稱 <span className="text-red-500">*</span></label>
                  <input
                    className={inputCls}
                    placeholder="例：昕力資訊股份有限公司"
                    value={form.companyName}
                    onChange={(e) => set("companyName", e.target.value)}
                  />
                  {errors.companyName && <p className={errCls}>{errors.companyName}</p>}
                </div>
                <div>
                  <label className={labelCls}>公司規模 <span className="text-red-500">*</span></label>
                  <select className={selectCls} value={form.companySize} onChange={(e) => set("companySize", e.target.value)}>
                    <option value="">請選擇</option>
                    {companySizes.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.companySize && <p className={errCls}>{errors.companySize}</p>}
                </div>
                <div>
                  <label className={labelCls}>所屬產業 <span className="text-red-500">*</span></label>
                  <select className={selectCls} value={form.industry} onChange={(e) => set("industry", e.target.value)}>
                    <option value="">請選擇</option>
                    {industries.map((i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                  {errors.industry && <p className={errCls}>{errors.industry}</p>}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* ── 聯絡人資訊 ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">2</span>
                <p className="text-gray-900 text-[15px] font-bold">聯絡人資訊</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>聯絡人姓名 <span className="text-red-500">*</span></label>
                  <input
                    className={inputCls}
                    placeholder="王小明"
                    value={form.contactName}
                    onChange={(e) => set("contactName", e.target.value)}
                  />
                  {errors.contactName && <p className={errCls}>{errors.contactName}</p>}
                </div>
                <div>
                  <label className={labelCls}>職稱</label>
                  <input
                    className={inputCls}
                    placeholder="IT 總監 / CTO / 採購主管"
                    value={form.jobTitle}
                    onChange={(e) => set("jobTitle", e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>商務 Email <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    className={inputCls}
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                  />
                  {errors.email && <p className={errCls}>{errors.email}</p>}
                </div>
                <div>
                  <label className={labelCls}>聯絡電話 <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    className={inputCls}
                    placeholder="+886-2-xxxx-xxxx"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                  />
                  {errors.phone && <p className={errCls}>{errors.phone}</p>}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* ── 方案選擇 ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">3</span>
                <p className="text-gray-900 text-[15px] font-bold">方案選擇</p>
              </div>

              {/* Hardware */}
              <div className="mb-5">
                <label className={labelCls}>硬體方案 <span className="text-red-500">*</span></label>
                <select
                  className={selectCls}
                  value={form.hardwareSlug}
                  onChange={(e) => set("hardwareSlug", e.target.value)}
                >
                  <option value="">請選擇硬體方案</option>
                  {hardwareProducts.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name}（{p.brand}）
                    </option>
                  ))}
                </select>
                {errors.hardwareSlug && <p className={errCls}>{errors.hardwareSlug}</p>}
              </div>

              {/* Software multi-select */}
              <div className="mb-5">
                <label className={labelCls}>軟體方案（可複選）</label>
                <div className="grid grid-cols-2 gap-2">
                  {softwareProducts.map((sw) => {
                    const checked = form.softwareIds.includes(sw.id);
                    return (
                      <label
                        key={sw.id}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition ${
                          checked
                            ? "border-[#2356D8] bg-blue-50"
                            : "border-gray-200 bg-white hover:border-blue-200 hover:bg-gray-50"
                        }`}
                        onClick={() => toggleSoftware(sw.id)}
                      >
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border transition ${
                            checked ? "bg-[#2356D8] border-[#2356D8]" : "border-gray-300"
                          }`}
                        >
                          {checked && (
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                              <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-gray-800 text-[13px] font-medium truncate">{sw.productName}</p>
                          <p className="text-gray-400 text-[11px] truncate">{sw.vendor}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className={labelCls}>預算範圍</label>
                <div className="flex flex-wrap gap-2">
                  {budgetRanges.map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => set("budget", form.budget === b ? "" : b)}
                      className={`px-4 py-2 rounded-full text-[13px] font-medium border transition ${
                        form.budget === b
                          ? "bg-[#2356D8] border-[#2356D8] text-white"
                          : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-[#2356D8] bg-white"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* ── 需求說明 ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">4</span>
                <p className="text-gray-900 text-[15px] font-bold">需求說明</p>
              </div>
              <textarea
                className={`${inputCls} resize-none`}
                rows={4}
                placeholder="請描述您的 AI 部署目標、現有系統環境、或任何特定需求..."
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
              />
            </div>

            {/* Notice */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-4 flex gap-3">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                <circle cx="8" cy="8" r="7.5" stroke="#2356D8" strokeWidth="1" />
                <rect x="7.25" y="7" width="1.5" height="5" rx="0.75" fill="#2356D8" />
                <rect x="7.25" y="4" width="1.5" height="1.5" rx="0.75" fill="#2356D8" />
              </svg>
              <p className="text-gray-600 text-[13px] leading-relaxed">
                提交後，<span className="text-gray-900 font-semibold">AISO 專業顧問</span>將於{" "}
                <span className="text-[#2356D8] font-semibold">2 個工作日內</span>{" "}
                與您聯繫，為您量身規劃軟硬整合報價方案。您的資料僅供報價服務使用，不會用於其他用途。
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#2356D8] text-white py-4 rounded-xl text-[16px] font-semibold hover:bg-[#1d4abf] transition shadow-md"
            >
              送出報價需求
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { hardwareProducts } from "@/data/hardware";
import { softwareProducts } from "@/data/software";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  defaultHardwareSlug?: string;
};

// digiRunner first (left), SysTalk.VIKI second (right)
const LOCKED_SOFTWARE = ["digirunner", "systalk-viki"];

const industries = [
  "Finance / Banking / Insurance",
  "Manufacturing / Semiconductor",
  "Healthcare / Biotech",
  "Retail / E-commerce",
  "Government / Public Sector",
  "Telecom / Technology",
  "Education",
  "Other",
];

const companySizes = [
  "1–49 employees",
  "50–199 employees",
  "200–999 employees",
  "1,000+ employees",
];

const budgetRanges = [
  "< USD 10,000",
  "USD 10,000 – 50,000",
  "USD 50,000 – 200,000",
  "USD 200,000+",
  "Not yet determined",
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
  softwareIds: [...LOCKED_SOFTWARE],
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

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <rect x="3" y="7" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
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
  const [form, setForm] = useState<FormData>({
    ...empty,
    hardwareSlug: defaultHardwareSlug ?? "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [step, setStep] = useState<"form" | "auth-prompt" | "done">("form");

  useEffect(() => {
    if (isOpen) {
      setForm({ ...empty, hardwareSlug: defaultHardwareSlug ?? "" });
      setErrors({});
      setStep("form");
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

  // Single-select for non-locked software
  function selectSoftware(id: string) {
    if (LOCKED_SOFTWARE.includes(id)) return;
    setForm((f) => {
      const lockedOnly = f.softwareIds.filter((s) => LOCKED_SOFTWARE.includes(s));
      const alreadySelected = f.softwareIds.includes(id);
      return {
        ...f,
        softwareIds: alreadySelected ? lockedOnly : [...lockedOnly, id],
      };
    });
  }

  function validate() {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.companyName.trim()) e.companyName = "Required";
    if (!form.companySize) e.companySize = "Please select";
    if (!form.industry) e.industry = "Please select";
    if (!form.contactName.trim()) e.contactName = "Required";
    if (!form.email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email format";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.hardwareSlug) e.hardwareSlug = "Please select a hardware solution";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStep("auth-prompt");
  }

  const selectedHardware = hardwareProducts.find((p) => p.slug === form.hardwareSlug);
  const isHardwarePreset = !!defaultHardwareSlug;

  const lockedSoftwareItems = LOCKED_SOFTWARE.map((id) => softwareProducts.find((s) => s.id === id)).filter(Boolean);
  const selectableSoftware = softwareProducts.filter((s) => !LOCKED_SOFTWARE.includes(s.id));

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
            <h2 className="text-gray-900 text-[20px] font-bold">Request Information</h2>
            <p className="text-gray-500 text-[13px] mt-0.5">
              Fill in the details below and an AISO consultant will contact you within 2 business days.
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition p-2 rounded-lg hover:bg-gray-100">
            <XIcon />
          </button>
        </div>

        {step === "auth-prompt" ? (
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
            <CheckCircle />
            <h3 className="text-gray-900 text-[22px] font-bold mt-6 mb-2">Request Submitted!</h3>
            <p className="text-gray-500 text-[14px] mb-8">
              Thank you for your inquiry. Would you like to register as an AISO member?
            </p>
            <div className="w-full max-w-sm bg-blue-50 border border-blue-100 rounded-2xl px-6 py-5 text-left mb-4">
              <p className="text-gray-800 text-[14px] font-semibold mb-1">Member Benefits</p>
              <ul className="text-gray-500 text-[13px] leading-relaxed space-y-1 mt-2">
                <li>• Track your quote status and consultant replies anytime</li>
                <li>• Manage all your inquiry history</li>
                <li>• Get priority access to AISO&apos;s latest offers</li>
              </ul>
            </div>
            <div className="w-full max-w-sm flex flex-col gap-3">
              <a href="/login?tab=register" className="block w-full text-center bg-[#2356D8] text-white py-3 rounded-xl text-[15px] font-semibold hover:bg-[#1d4abf] transition" onClick={onClose}>
                Yes, Register Now
              </a>
              <a href="/login" className="block w-full text-center border border-[#2356D8] text-[#2356D8] py-3 rounded-xl text-[15px] font-semibold hover:bg-blue-50 transition" onClick={onClose}>
                I have an account, Log In
              </a>
              <button onClick={() => setStep("done")} className="w-full text-gray-400 text-[14px] py-2 hover:text-gray-600 transition">
                No thanks, continue
              </button>
            </div>
          </div>

        ) : step === "done" ? (
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M4 8C4 6.9 4.9 6 6 6H26C27.1 6 28 6.9 28 8V22C28 23.1 27.1 24 26 24H6C4.9 24 4 23.1 4 22V8Z" stroke="#2356D8" strokeWidth="1.8" />
                <path d="M4 9L16 17L28 9" stroke="#2356D8" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="text-gray-900 text-[22px] font-bold mb-3">Thank You!</h3>
            <p className="text-gray-500 text-[15px] leading-relaxed max-w-xs">
              A specialist will contact you within <span className="text-[#2356D8] font-semibold">24 hours</span>.
            </p>
            <button onClick={onClose} className="mt-10 w-full max-w-sm bg-[#2356D8] text-white py-3 rounded-xl text-[15px] font-semibold hover:bg-[#1d4abf] transition">
              Close
            </button>
          </div>

        ) : (
          <form onSubmit={handleSubmit} noValidate className="px-8 py-7 flex flex-col gap-7">

            {/* ── 1. Company Information ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">1</span>
                <p className="text-gray-900 text-[15px] font-bold">Company Information</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className={labelCls}>Company Name <span className="text-red-500">*</span></label>
                  <input className={inputCls} placeholder="e.g., AISO Technology Inc." value={form.companyName} onChange={(e) => set("companyName", e.target.value)} />
                  {errors.companyName && <p className={errCls}>{errors.companyName}</p>}
                </div>
                <div>
                  <label className={labelCls}>Company Size <span className="text-red-500">*</span></label>
                  <select className={selectCls} value={form.companySize} onChange={(e) => set("companySize", e.target.value)}>
                    <option value="">Please select</option>
                    {companySizes.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.companySize && <p className={errCls}>{errors.companySize}</p>}
                </div>
                <div>
                  <label className={labelCls}>Industry <span className="text-red-500">*</span></label>
                  <select className={selectCls} value={form.industry} onChange={(e) => set("industry", e.target.value)}>
                    <option value="">Please select</option>
                    {industries.map((i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                  {errors.industry && <p className={errCls}>{errors.industry}</p>}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* ── 2. Contact Information ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">2</span>
                <p className="text-gray-900 text-[15px] font-bold">Contact Information</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Contact Name <span className="text-red-500">*</span></label>
                  <input className={inputCls} placeholder="John Smith" value={form.contactName} onChange={(e) => set("contactName", e.target.value)} />
                  {errors.contactName && <p className={errCls}>{errors.contactName}</p>}
                </div>
                <div>
                  <label className={labelCls}>Job Title</label>
                  <input className={inputCls} placeholder="IT Director / CTO / Procurement Manager" value={form.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Business Email <span className="text-red-500">*</span></label>
                  <input type="email" className={inputCls} placeholder="name@company.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
                  {errors.email && <p className={errCls}>{errors.email}</p>}
                </div>
                <div>
                  <label className={labelCls}>Phone Number <span className="text-red-500">*</span></label>
                  <input type="tel" className={inputCls} placeholder="+1-xxx-xxx-xxxx" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                  {errors.phone && <p className={errCls}>{errors.phone}</p>}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* ── 3. Solution Selection ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">3</span>
                <p className="text-gray-900 text-[15px] font-bold">Solution Selection</p>
              </div>

              {/* Hardware — read-only if pre-selected, dropdown if not */}
              <div className="mb-5">
                <label className={labelCls}>Hardware Solution <span className="text-red-500">*</span></label>
                {isHardwarePreset ? (
                  <div className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-700 text-[14px]">
                    {selectedHardware ? `${selectedHardware.name} (${selectedHardware.brand})` : form.hardwareSlug}
                  </div>
                ) : (
                  <>
                    <select className={selectCls} value={form.hardwareSlug} onChange={(e) => set("hardwareSlug", e.target.value)}>
                      <option value="">Please select a hardware solution</option>
                      {hardwareProducts.map((p) => (
                        <option key={p.slug} value={p.slug}>{p.name} ({p.brand})</option>
                      ))}
                    </select>
                    {errors.hardwareSlug && <p className={errCls}>{errors.hardwareSlug}</p>}
                  </>
                )}
              </div>

              {/* Software — locked items pinned at top */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-1.5">
                  <label className={`${labelCls} mb-0`}>Software Solutions</label>
                </div>

                {/* Bundled note */}
                <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-3">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                    <circle cx="8" cy="8" r="7.5" stroke="#2356D8" strokeWidth="1" />
                    <rect x="7.25" y="7" width="1.5" height="5" rx="0.75" fill="#2356D8" />
                    <rect x="7.25" y="4" width="1.5" height="1.5" rx="0.75" fill="#2356D8" />
                  </svg>
                  <p className="text-[#2356D8] text-[12px] leading-relaxed">
                    <span className="font-semibold">digiRunner</span> and <span className="font-semibold">SysTalk.VIKI</span> are bundled with every hardware purchase — included at no additional cost.
                  </p>
                </div>

                {/* Locked (bundled) software — digiRunner left, SysTalk.VIKI right */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {lockedSoftwareItems.map((sw) => sw && (
                    <div
                      key={sw.id}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-[#2356D8] bg-blue-50 cursor-not-allowed"
                    >
                      <div className="w-4 h-4 rounded flex items-center justify-center shrink-0 bg-[#2356D8] border-[#2356D8] border">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-gray-800 text-[13px] font-medium truncate">{sw.productName}</p>
                        <p className="text-gray-400 text-[11px] truncate">{sw.vendor}</p>
                      </div>
                      <span className="flex items-center gap-1 text-[#2356D8] text-[11px] font-medium shrink-0">
                        <LockIcon />
                        Included
                      </span>
                    </div>
                  ))}
                </div>

                {/* Selectable software — single select */}
                <label className="block text-gray-500 text-[12px] mb-2">Additional Software <span className="text-gray-400">(Select one)</span></label>
                <div className="grid grid-cols-2 gap-2">
                  {selectableSoftware.map((sw) => {
                    const selected = form.softwareIds.includes(sw.id);
                    return (
                      <label
                        key={sw.id}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition ${
                          selected ? "border-[#2356D8] bg-blue-50" : "border-gray-200 bg-white hover:border-blue-200 hover:bg-gray-50"
                        }`}
                        onClick={() => selectSoftware(sw.id)}
                      >
                        {/* Radio circle */}
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border-2 transition ${
                          selected ? "border-[#2356D8]" : "border-gray-300"
                        }`}>
                          {selected && <div className="w-2 h-2 rounded-full bg-[#2356D8]" />}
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
                <label className={labelCls}>Budget Range</label>
                <div className="flex flex-wrap gap-2">
                  {budgetRanges.map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => set("budget", form.budget === b ? "" : b)}
                      className={`px-4 py-2 rounded-full text-[13px] font-medium border transition ${
                        form.budget === b ? "bg-[#2356D8] border-[#2356D8] text-white" : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-[#2356D8] bg-white"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* ── 4. Requirements ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#2356D8] text-white text-[12px] font-bold flex items-center justify-center shrink-0">4</span>
                <p className="text-gray-900 text-[15px] font-bold">Requirements</p>
              </div>
              <textarea
                className={`${inputCls} resize-none`}
                rows={4}
                placeholder="Please describe your AI deployment goals, existing system environment, or any specific requirements..."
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
                After submission, an <span className="text-gray-900 font-semibold">AISO consultant</span> will contact you within{" "}
                <span className="text-[#2356D8] font-semibold">2 business days</span>{" "}
                to prepare a tailored hardware-software solution quote. Your information will only be used for this inquiry.
              </p>
            </div>

            {/* Submit */}
            <button type="submit" className="w-full bg-[#2356D8] text-white py-4 rounded-xl text-[16px] font-semibold hover:bg-[#1d4abf] transition shadow-md">
              Submit Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

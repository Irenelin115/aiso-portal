"use client";

import { useState } from "react";
import { hardwareProducts as initialHW, type HardwareProduct } from "@/data/hardware";
import { softwareProducts as initialSW, type SoftwareProduct } from "@/data/software";
import HardwareForm from "@/components/admin/HardwareForm";
import SoftwareForm from "@/components/admin/SoftwareForm";

// ─── Types ─────────────────────────────────────────────────────────────────────

type Tab = "hardware" | "software";
type PanelMode = "closed" | "create" | "edit";

// ─── Status Badge ──────────────────────────────────────────────────────────────

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1 rounded-full ${
      active ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-green-500" : "bg-gray-400"}`} />
      {active ? "已上架" : "未上架"}
    </span>
  );
}

// ─── Toast ─────────────────────────────────────────────────────────────────────

function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
  setTimeout(onDone, 2500);
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-6 py-3 rounded-2xl shadow-xl text-[14px] font-medium flex items-center gap-3">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="7" fill="#22C55E" />
        <path d="M5 8L7 10L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {msg}
    </div>
  );
}

// ─── Hardware List ─────────────────────────────────────────────────────────────

function HardwareList({
  items,
  onEdit,
  onDelete,
  onToggle,
}: {
  items: (HardwareProduct & { active: boolean })[];
  onEdit: (item: HardwareProduct & { active: boolean }) => void;
  onDelete: (slug: string) => void;
  onToggle: (slug: string) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide pl-4">產品名稱</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">類別</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">品牌</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">定價</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">推薦軟體</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">狀態</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {items.map((item) => (
            <tr key={item.slug} className="hover:bg-gray-50/60 transition">
              <td className="py-4 pl-4">
                <p className="text-gray-900 text-[14px] font-semibold">{item.name}</p>
                <p className="text-gray-400 text-[12px] font-mono">{item.slug}</p>
              </td>
              <td className="py-4">
                <span className="bg-blue-50 text-blue-700 text-[12px] px-2.5 py-1 rounded-full font-medium">
                  {item.category}
                </span>
              </td>
              <td className="py-4 text-gray-600 text-[14px]">{item.brand}</td>
              <td className="py-4 text-gray-700 text-[14px] font-medium">{item.price}</td>
              <td className="py-4">
                <span className="text-[#2356D8] text-[13px] font-medium">
                  {item.matchTags.length} 個標籤
                </span>
              </td>
              <td className="py-4">
                <button onClick={() => onToggle(item.slug)}>
                  <StatusBadge active={item.active} />
                </button>
              </td>
              <td className="py-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(item)}
                    className="text-[#2356D8] text-[13px] font-medium hover:underline px-2 py-1 rounded hover:bg-blue-50 transition"
                  >
                    編輯
                  </button>
                  <button
                    onClick={() => onDelete(item.slug)}
                    className="text-red-500 text-[13px] font-medium hover:underline px-2 py-1 rounded hover:bg-red-50 transition"
                  >
                    刪除
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 && (
        <div className="text-center py-20 text-gray-400 text-[15px]">尚無硬體產品</div>
      )}
    </div>
  );
}

// ─── Software List ─────────────────────────────────────────────────────────────

function SoftwareList({
  items,
  onEdit,
  onDelete,
  onToggle,
}: {
  items: (SoftwareProduct & { active: boolean })[];
  onEdit: (item: SoftwareProduct & { active: boolean }) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide pl-4">產品名稱</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">廠商</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">適用產業</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">Key Features</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">狀態</th>
            <th className="pb-3 text-[12px] text-gray-400 font-semibold uppercase tracking-wide">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50/60 transition">
              <td className="py-4 pl-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0"
                    style={{ backgroundColor: item.logoColor + "18", color: item.logoColor }}
                  >
                    {item.logoText.slice(0, 3)}
                  </div>
                  <div>
                    <p className="text-gray-900 text-[14px] font-semibold">{item.productName}</p>
                    <p className="text-gray-400 text-[12px]">{item.tagline}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 text-gray-600 text-[14px]">{item.vendor}</td>
              <td className="py-4">
                <div className="flex flex-wrap gap-1">
                  {item.industries.slice(0, 2).map((ind) => (
                    <span key={ind} className="bg-gray-100 text-gray-600 text-[11px] px-2 py-0.5 rounded-full">{ind}</span>
                  ))}
                  {item.industries.length > 2 && (
                    <span className="text-gray-400 text-[11px]">+{item.industries.length - 2}</span>
                  )}
                </div>
              </td>
              <td className="py-4 text-gray-500 text-[13px]">{item.keyFeatures.length} 項</td>
              <td className="py-4">
                <button onClick={() => onToggle(item.id)}>
                  <StatusBadge active={item.active} />
                </button>
              </td>
              <td className="py-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onEdit(item)}
                    className="text-[#2356D8] text-[13px] font-medium hover:underline px-2 py-1 rounded hover:bg-blue-50 transition"
                  >
                    編輯
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-red-500 text-[13px] font-medium hover:underline px-2 py-1 rounded hover:bg-red-50 transition"
                  >
                    刪除
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 && (
        <div className="text-center py-20 text-gray-400 text-[15px]">尚無軟體產品</div>
      )}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ProductsPage() {
  const [tab, setTab] = useState<Tab>("hardware");

  // Hardware state
  const [hwItems, setHwItems] = useState(
    initialHW.map((p) => ({ ...p, active: true }))
  );
  const [hwPanel, setHwPanel] = useState<PanelMode>("closed");
  const [hwEditing, setHwEditing] = useState<(HardwareProduct & { active: boolean }) | null>(null);

  // Software state
  const [swItems, setSwItems] = useState(
    initialSW.map((p) => ({ ...p, active: true }))
  );
  const [swPanel, setSwPanel] = useState<PanelMode>("closed");
  const [swEditing, setSwEditing] = useState<(SoftwareProduct & { active: boolean }) | null>(null);

  // Toast
  const [toast, setToast] = useState("");

  // ── Hardware handlers ──

  function hwOpenCreate() {
    setHwEditing(null);
    setHwPanel("create");
  }

  function hwOpenEdit(item: HardwareProduct & { active: boolean }) {
    setHwEditing(item);
    setHwPanel("edit");
  }

  function hwDelete(slug: string) {
    if (!confirm("確定要刪除此硬體產品？")) return;
    setHwItems((prev) => prev.filter((p) => p.slug !== slug));
    setToast("硬體產品已刪除");
  }

  function hwToggle(slug: string) {
    setHwItems((prev) =>
      prev.map((p) => p.slug === slug ? { ...p, active: !p.active } : p)
    );
  }

  function hwSave(data: HardwareProduct & { active: boolean }) {
    if (hwPanel === "create") {
      setHwItems((prev) => [...prev, data]);
      setToast("硬體產品已新增");
    } else {
      setHwItems((prev) => prev.map((p) => p.slug === data.slug ? data : p));
      setToast("硬體產品已更新");
    }
    setHwPanel("closed");
  }

  // ── Software handlers ──

  function swOpenCreate() {
    setSwEditing(null);
    setSwPanel("create");
  }

  function swOpenEdit(item: SoftwareProduct & { active: boolean }) {
    setSwEditing(item);
    setSwPanel("edit");
  }

  function swDelete(id: string) {
    if (!confirm("確定要刪除此軟體產品？")) return;
    setSwItems((prev) => prev.filter((p) => p.id !== id));
    setToast("軟體產品已刪除");
  }

  function swToggle(id: string) {
    setSwItems((prev) =>
      prev.map((p) => p.id === id ? { ...p, active: !p.active } : p)
    );
  }

  function swSave(data: SoftwareProduct & { active: boolean }) {
    if (swPanel === "create") {
      setSwItems((prev) => [...prev, data]);
      setToast("軟體產品已新增");
    } else {
      setSwItems((prev) => prev.map((p) => p.id === data.id ? data : p));
      setToast("軟體產品已更新");
    }
    setSwPanel("closed");
  }

  const panelOpen = hwPanel !== "closed" || swPanel !== "closed";

  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* Toast */}
      {toast && <Toast msg={toast} onDone={() => setToast("")} />}

      {/* ── Main content ── */}
      <div className={`flex-1 overflow-y-auto transition-all duration-300 ${panelOpen ? "mr-[580px]" : ""}`}>
        {/* Header */}
        <div className="sticky top-0 bg-[#F5F7FA] border-b border-gray-200 px-8 py-5 flex items-center justify-between z-10">
          <div>
            <h1 className="text-gray-900 text-[22px] font-bold">上架管理</h1>
            <p className="text-gray-400 text-[13px] mt-0.5">管理硬體與軟體產品的上架內容</p>
          </div>
          <button
            onClick={tab === "hardware" ? hwOpenCreate : swOpenCreate}
            className="bg-[#2356D8] text-white px-5 py-2.5 rounded-xl text-[14px] font-semibold hover:bg-[#1d4abf] transition flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1V13M1 7H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
            新增{tab === "hardware" ? "硬體" : "軟體"}
          </button>
        </div>

        {/* Tabs */}
        <div className="px-8 pt-6 pb-0 flex gap-1">
          {(["hardware", "software"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-t-xl text-[14px] font-semibold transition border-b-2 ${
                tab === t
                  ? "bg-white border-[#2356D8] text-[#2356D8] shadow-sm"
                  : "bg-transparent border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {t === "hardware" ? `🖥  Hardware（${hwItems.length}）` : `💾  Software（${swItems.length}）`}
            </button>
          ))}
        </div>

        {/* Table card */}
        <div className="px-8 pb-8">
          <div className="bg-white rounded-b-2xl rounded-tr-2xl shadow-sm border border-gray-200 p-6">
            {tab === "hardware" ? (
              <HardwareList
                items={hwItems}
                onEdit={hwOpenEdit}
                onDelete={hwDelete}
                onToggle={hwToggle}
              />
            ) : (
              <SoftwareList
                items={swItems}
                onEdit={swOpenEdit}
                onDelete={swDelete}
                onToggle={swToggle}
              />
            )}
          </div>
        </div>
      </div>

      {/* ── Slide-in Panel: Hardware ── */}
      {hwPanel !== "closed" && (
        <div className="fixed top-0 right-0 h-full w-[580px] bg-white shadow-2xl border-l border-gray-200 z-40 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100 shrink-0">
            <h2 className="text-gray-900 text-[18px] font-bold">
              {hwPanel === "create" ? "新增硬體產品" : "編輯硬體產品"}
            </h2>
            <button
              onClick={() => setHwPanel("closed")}
              className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <HardwareForm
              initial={hwEditing}
              softwareOptions={swItems}
              onSave={hwSave}
              onCancel={() => setHwPanel("closed")}
            />
          </div>
        </div>
      )}

      {/* ── Slide-in Panel: Software ── */}
      {swPanel !== "closed" && (
        <div className="fixed top-0 right-0 h-full w-[580px] bg-white shadow-2xl border-l border-gray-200 z-40 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100 shrink-0">
            <h2 className="text-gray-900 text-[18px] font-bold">
              {swPanel === "create" ? "新增軟體產品" : "編輯軟體產品"}
            </h2>
            <button
              onClick={() => setSwPanel("closed")}
              className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <SoftwareForm
              initial={swEditing}
              onSave={swSave}
              onCancel={() => setSwPanel("closed")}
            />
          </div>
        </div>
      )}
    </div>
  );
}

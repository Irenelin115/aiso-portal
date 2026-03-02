"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    label: "企業帳號管理",
    href: "/admin/accounts",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 17C3 14.2 6.1 12 10 12C13.9 12 17 14.2 17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "首頁維護",
    href: "/admin/homepage",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <path d="M3 9.5L10 3L17 9.5V17H13V13H7V17H3V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "上架管理",
    href: "/admin/products",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="7" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 7V5C6 3.3 7.3 2 9 2H11C12.7 2 14 3.3 14 5V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="2" y1="11" x2="18" y2="11" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "訂單紀錄",
    href: "/admin/orders",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <rect x="4" y="2" width="12" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <line x1="7" y1="7" x2="13" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="7" y1="10" x2="13" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="7" y1="13" x2="10" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "信件通知管理",
    href: "/admin/notifications",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="5" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 7L10 12L18 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Support & Ticketing",
    href: "/admin/support",
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 14V14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 11C10 9.5 11.5 9 11.5 7.5C11.5 6.4 10.8 5.5 10 5.5C9.2 5.5 8.5 6.1 8.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <aside className="w-60 shrink-0 bg-[#111827] min-h-screen flex flex-col">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/8">
        <Link href="/admin/products" className="flex items-center gap-2">
          <span className="text-[22px] font-black text-white tracking-tight">AISO</span>
          <span className="text-[11px] font-semibold text-gray-400 bg-white/10 px-2 py-0.5 rounded-full">
            Admin
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition ${
                active
                  ? "bg-[#2356D8] text-white"
                  : "text-gray-400 hover:bg-white/8 hover:text-white"
              }`}
            >
              <span className={active ? "text-white" : "text-gray-500"}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom: view site + user */}
      <div className="px-3 py-4 border-t border-white/8 flex flex-col gap-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] text-gray-500 hover:text-white hover:bg-white/8 transition"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M11 3H17V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17 3L9 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M9 5H4C3.4 5 3 5.4 3 6V16C3 16.6 3.4 17 4 17H14C14.6 17 15 16.6 15 16V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          前往前台
        </Link>
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div className="w-7 h-7 rounded-full bg-[#2356D8] flex items-center justify-center text-white text-[12px] font-bold shrink-0">
            A
          </div>
          <div className="min-w-0">
            <p className="text-white text-[13px] font-medium truncate">Admin User</p>
            <p className="text-gray-500 text-[11px] truncate">admin@aiso.ai</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

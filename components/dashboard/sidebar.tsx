"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bell, Building2, ClipboardList, CreditCard, LayoutDashboard, LifeBuoy, Settings, ShieldCheck, Users, UserRound, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavigationItem = { label: string; href: string; icon: LucideIcon; count?: string };

const navigation: NavigationItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Employees", href: "/dashboard/employees", icon: Users },
  { label: "Customers", href: "/dashboard/customers", icon: UserRound },
  { label: "Invoices", href: "/dashboard/invoices", icon: CreditCard }
];
const workspace: NavigationItem[] = [
  { label: "Security overview", href: "/dashboard/security", icon: ShieldCheck },
  { label: "Reports & analytics", href: "/dashboard/reports", icon: BarChart3 },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell, count: "3" }
];
const settings: NavigationItem[] = [
  { label: "Company profile", href: "/dashboard/company", icon: Building2 },
  { label: "Settings", href: "/dashboard/settings", icon: Settings }
];

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const renderLinks = (items: NavigationItem[]) => items.map(({ label, href, icon: Icon, count }) => (
    <Link key={href} href={href} onClick={onClose} className={`nav-link ${pathname === href ? "active" : ""}`}>
      <Icon size={16} strokeWidth={1.8}/><span className="flex-1">{label}</span>
      {count && <span className="rounded-full bg-blue-500 px-1.5 py-0.5 text-[9px] text-white">{count}</span>}
    </Link>
  ));
  return (
    <>
      <div className={`mobile-overlay ${open ? "open" : ""}`} onClick={onClose} aria-hidden="true"/>
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="flex items-center justify-between px-2">
          <Link href="/dashboard" onClick={onClose} className="flex items-center gap-2.5 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#3978f6]"><BarChart3 size={19}/></span>
            <span className="text-[14px] font-bold tracking-tight">smartbusiness<span className="text-[#76a0ff]">360</span></span>
          </Link>
          <button onClick={onClose} className="rounded p-1 text-slate-400 hover:text-white md:hidden" aria-label="Close navigation"><X size={19}/></button>
        </div>
        <div className="mt-9 px-2"><div className="mb-2 text-[9px] font-bold uppercase tracking-[.13em] text-[#75839d]">Workspace</div>{renderLinks(navigation)}</div>
        <div className="mt-7 px-2"><div className="mb-2 text-[9px] font-bold uppercase tracking-[.13em] text-[#75839d]">Manage</div>{renderLinks(workspace)}</div>
        <div className="mt-7 px-2"><div className="mb-2 text-[9px] font-bold uppercase tracking-[.13em] text-[#75839d]">Account</div>{renderLinks(settings)}</div>
        <div className="mt-auto">
          <div className="mx-1 mb-4 rounded-lg border border-[#263653] bg-[#172641] p-3.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-white"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> Demo workspace</div>
            <p className="mt-2 text-[10px] leading-4 text-[#95a4bf]">You&apos;re viewing sample data. No connected services.</p>
            <Link href="/" className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-[#91b2ff]"><LifeBuoy size={12}/> About SmartBusiness 360</Link>
          </div>
          <div className="flex items-center gap-2.5 border-t border-[#263653] px-2 pt-4">
            <span className="avatar avatar-lavender !h-8 !w-8">AC</span><span className="min-w-0 flex-1"><span className="block truncate text-[11px] font-semibold text-white">Alex Chen</span><span className="block truncate text-[9px] text-[#8493ad]">Workspace owner · demo</span></span>
            <ClipboardList size={15} className="text-[#8090ab]"/>
          </div>
        </div>
      </aside>
    </>
  );
}

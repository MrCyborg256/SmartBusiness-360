"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { customers, employees, invoices } from "@/lib/sample-data";

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = term ? [
    ...employees.filter((item) => `${item.name} ${item.role} ${item.email}`.toLowerCase().includes(term)).map((item) => ({ href: "/dashboard/employees", title: item.name, detail: `${item.role} · Employee` })),
    ...customers.filter((item) => `${item.name} ${item.company} ${item.email}`.toLowerCase().includes(term)).map((item) => ({ href: "/dashboard/customers", title: item.name, detail: `${item.company} · Customer` })),
    ...invoices.filter((item) => `${item.id} ${item.customer} ${item.email}`.toLowerCase().includes(term)).map((item) => ({ href: "/dashboard/invoices", title: item.id, detail: `${item.customer} · Invoice` }))
  ].slice(0, 6) : [];
  return (
    <header className="topbar">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="rounded p-1.5 text-slate-500 hover:bg-slate-100 md:hidden" aria-label="Open navigation"><Menu size={19}/></button>
        <div className="hidden items-center gap-2 text-[11px] text-slate-400 sm:flex"><span>Workspace</span><span>/</span><span className="font-medium text-slate-600">Northstar Creative</span></div>
      </div>
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="relative hidden sm:block"><label><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input className="input-control !h-[35px] w-[195px] !pl-9 !text-[11px]" placeholder="Search workspace..." value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search workspace"/></label>{term && <div className="absolute right-0 top-[42px] z-40 w-[280px] overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-xl">{results.length ? results.map((result,index)=><Link key={`${result.href}-${result.title}-${index}`} href={result.href} onClick={()=>setQuery("")} className="block px-3 py-2.5 hover:bg-blue-50"><span className="block text-[11px] font-semibold text-slate-700">{result.title}</span><span className="mt-1 block text-[9px] text-slate-400">{result.detail}</span></Link>) : <div className="px-3 py-3 text-[10px] text-slate-400">No matching sample records.</div>}</div>}</div>
        <Link href="/dashboard/notifications" className="relative rounded-md p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Notifications"><Bell size={17}/><span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-blue-500"/></Link>
        <div className="hidden h-7 w-px bg-slate-200 sm:block"/>
        <button className="flex items-center gap-2"><span className="avatar avatar-lavender !h-8 !w-8 !text-[10px]">AC</span><span className="hidden text-left sm:block"><span className="block text-[11px] font-semibold text-slate-700">Alex Chen</span><span className="block text-[9px] text-slate-400">Owner</span></span><ChevronDown size={13} className="hidden text-slate-400 sm:block"/></button>
      </div>
    </header>
  );
}

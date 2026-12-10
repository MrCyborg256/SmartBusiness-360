"use client";

import { useState } from "react";
import { Bell, Check, CheckCheck, CircleDollarSign, Users, X } from "lucide-react";
import { PageHeading } from "@/components/ui/page-heading";

const initialItems = [
  { id:1, title:"Invoice payment recorded", body:"Cape Collective · INV-2024 marked as paid in sample records.", time:"Today, 9:42 AM", icon:CircleDollarSign, color:"green", unread:true },
  { id:2, title:"New customer lead", body:"Ava Thompson from Sunday Supply was added to your demo customer list.", time:"Today, 8:16 AM", icon:Users, color:"blue", unread:true },
  { id:3, title:"Invoice needs attention", body:"INV-2022 for Studio Luma is marked overdue in sample data.", time:"Yesterday, 4:30 PM", icon:CircleDollarSign, color:"orange", unread:true },
  { id:4, title:"Weekly business summary", body:"Your latest sample summary is ready to view in reports.", time:"Friday, 10:00 AM", icon:Bell, color:"purple", unread:false }
];

export default function NotificationsPage() {
  const [items,setItems]=useState(initialItems);
  const unread=items.filter((item)=>item.unread).length;
  return <main className="content-wrap"><PageHeading eyebrow="Workspace activity" title="Notifications" description="Updates from your SmartBusiness 360 demonstration workspace." action={<button className="btn-secondary" onClick={()=>setItems((current)=>current.map((item)=>({...item,unread:false})))}><CheckCheck size={14}/> Mark all as read</button>}/>
    <div className="mb-5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-[11px] text-slate-500">These are locally generated demo notifications, not messages from connected services. <span className="ml-1 font-semibold text-slate-700">{unread} unread</span></div>
    <section className="card overflow-hidden">{items.length ? items.map(({id,title,body,time,icon:Icon,color,unread:unreadItem})=><article key={id} className={`flex items-start gap-3 border-b border-slate-100 px-5 py-5 last:border-0 ${unreadItem?"bg-blue-50/30":""}`}><span className={`grid h-10 w-10 flex-none place-items-center rounded-full ${color==="green"?"bg-emerald-50 text-emerald-600":color==="blue"?"bg-blue-50 text-blue-600":color==="orange"?"bg-orange-50 text-orange-600":"bg-violet-50 text-violet-600"}`}><Icon size={17}/></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h2 className="text-[12px] font-semibold text-slate-700">{title}</h2>{unreadItem&&<span className="h-1.5 w-1.5 rounded-full bg-blue-500"/>}</div><p className="mt-1 text-[11px] leading-5 text-slate-500">{body}</p><time className="mt-2 block text-[9px] text-slate-400">{time}</time></div><div className="flex gap-1"><button className="rounded p-1.5 text-slate-400 hover:bg-white hover:text-blue-600" aria-label="Mark as read" onClick={()=>setItems((current)=>current.map((item)=>item.id===id?{...item,unread:false}:item))}><Check size={14}/></button><button className="rounded p-1.5 text-slate-400 hover:bg-white hover:text-rose-600" aria-label="Dismiss notification" onClick={()=>setItems((current)=>current.filter((item)=>item.id!==id))}><X size={14}/></button></div></article>) : <div className="py-16 text-center"><Bell className="mx-auto text-slate-300" size={22}/><p className="mt-3 text-[13px] font-semibold">You&apos;re all caught up</p><p className="mt-1 text-[11px] text-slate-400">No notifications to show.</p></div>}</section>
  </main>;
}

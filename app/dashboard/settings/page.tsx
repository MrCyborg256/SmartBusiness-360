"use client";

import { useState } from "react";
import { Bell, Globe2, LockKeyhole, Save, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { PageHeading } from "@/components/ui/page-heading";

const initialPreferences = [
  { id:"invoice", title:"Invoice reminders", description:"Show reminders for invoices approaching their due date.", enabled:true },
  { id:"weekly", title:"Weekly business summary", description:"Include a summary in the workspace notifications.", enabled:true },
  { id:"security", title:"Security checklist prompts", description:"Show general security awareness reminders.", enabled:false }
];

export default function SettingsPage() {
  const [preferences,setPreferences]=useState(initialPreferences);
  const [saved,setSaved]=useState(false);
  const toggle=(id:string)=>{setPreferences((current)=>current.map((item)=>item.id===id?{...item,enabled:!item.enabled}:item));setSaved(false);};
  return <main className="content-wrap"><PageHeading eyebrow="Workspace preferences" title="Settings" description="Manage preferences for this local demonstration workspace."/>
    <div className="mb-5 flex gap-3 rounded-lg border border-blue-100 bg-blue-50/70 px-4 py-3 text-[11px] leading-5 text-blue-800"><LockKeyhole size={15} className="mt-0.5 flex-none"/><span>These controls are a UI demonstration and are not connected to authentication, security monitoring or external notification services.</span></div>
    <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
      <section className="card overflow-hidden"><div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4"><span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-600"><Bell size={16}/></span><div><h2 className="text-[13px] font-semibold">Notification preferences</h2><p className="mt-1 text-[10px] text-slate-400">Choose which demo reminders appear in this workspace.</p></div></div>{preferences.map(({id,title,description,enabled})=><div key={id} className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 last:border-0"><span className="flex-1"><span className="block text-[11px] font-semibold text-slate-700">{title}</span><span className="mt-1 block text-[10px] leading-4 text-slate-400">{description}</span></span><button type="button" role="switch" aria-checked={enabled} aria-label={`${title} ${enabled?"on":"off"}`} onClick={()=>toggle(id)} className={`relative h-6 w-11 rounded-full transition ${enabled?"bg-blue-500":"bg-slate-200"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${enabled?"left-6":"left-1"}`}/></button></div>)}</section>
      <div className="space-y-5">
        <section className="card p-5"><div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-50 text-violet-600"><Globe2 size={16}/></span><div><h2 className="text-[13px] font-semibold">Regional preferences</h2><p className="mt-1 text-[10px] text-slate-400">Display and locale defaults</p></div></div><div className="mt-5 space-y-4"><label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-slate-600">Currency</span><select className="input-control w-full" defaultValue="ZAR"><option value="ZAR">South African Rand (ZAR)</option><option value="USD">US Dollar (USD)</option><option value="EUR">Euro (EUR)</option></select></label><label className="block"><span className="mb-1.5 block text-[10px] font-semibold text-slate-600">Time zone</span><select className="input-control w-full" defaultValue="Africa/Johannesburg"><option value="Africa/Johannesburg">Africa/Johannesburg (SAST)</option><option value="UTC">UTC</option></select></label></div></section>
        <section className="card p-5"><div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600"><ShieldCheck size={16}/></span><div><h2 className="text-[13px] font-semibold">Privacy & security</h2><p className="mt-1 text-[10px] text-slate-400">Architecture notes</p></div></div><p className="mt-4 text-[11px] leading-5 text-slate-500">This demo does not authenticate users or store settings on a server. Add a verified identity provider and secured backend before using real business information.</p></section>
      </div>
    </div>
    <div className="mt-5 flex items-center justify-between"><span className="flex items-center gap-1.5 text-[10px] text-slate-400"><SlidersHorizontal size={13}/> Preferences are stored in the current page session only.</span><button className="btn-primary" onClick={()=>{setSaved(true);window.setTimeout(()=>setSaved(false),3500);}}><Save size={14}/>{saved?"Preferences saved":"Save preferences"}</button></div>
  </main>;
}

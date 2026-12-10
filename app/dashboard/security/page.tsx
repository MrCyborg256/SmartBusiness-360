import Link from "next/link";
import { Activity, ArrowRight, ClipboardCheck, KeyRound, LockKeyhole, ShieldAlert, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/ui/page-heading";
import { StatusPill } from "@/components/ui/status-pill";

const items = [
  { icon:KeyRound, title:"Account access review", description:"Review who should have access to business tools and shared accounts.", status:"Review", date:"Suggested monthly" },
  { icon:LockKeyhole, title:"Password practices", description:"Use unique, strong passwords and a trusted password manager.", status:"Action needed", date:"General guidance" },
  { icon:ClipboardCheck, title:"Backup readiness", description:"Confirm that your important business files have a separate, tested backup.", status:"Review", date:"Confirm with your provider" },
  { icon:Activity, title:"Device and software updates", description:"Keep operating systems and business software current.", status:"Healthy", date:"General guidance" }
];

export default function SecurityPage() {
  return <main className="content-wrap"><PageHeading eyebrow="Awareness · sample checklist" title="Security overview" description="A practical starting point for reviewing everyday security habits." action={<span className="pill pill-yellow"><ShieldAlert size={12} className="mr-1"/>Manual review only</span>}/>
    <div className="mb-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3.5 text-[11px] leading-5 text-amber-900"><ShieldAlert size={16} className="mt-0.5 flex-none"/><span><b>This is not live security monitoring.</b> No devices, accounts, backups or external services are connected. This sample checklist is informational only.</span></div>
    <div className="grid gap-4 sm:grid-cols-3"><div className="card p-5"><div className="flex items-center justify-between"><span className="eyebrow">Checklist items</span><ClipboardCheck size={17} className="text-blue-500"/></div><div className="mt-3 text-2xl font-bold">4</div><div className="mt-1 text-[10px] text-slate-400">General guidance, not scan results</div></div><div className="card p-5"><div className="flex items-center justify-between"><span className="eyebrow">Monitoring</span><Activity size={17} className="text-amber-500"/></div><div className="mt-3 text-[16px] font-bold">Not connected</div><div className="mt-1 text-[10px] text-slate-400">No monitoring service is configured</div></div><div className="card p-5"><div className="flex items-center justify-between"><span className="eyebrow">Latest review</span><ShieldCheck size={17} className="text-emerald-500"/></div><div className="mt-3 text-[16px] font-bold">Not recorded</div><div className="mt-1 text-[10px] text-slate-400">Checklist has not been submitted</div></div></div>
    <section className="card mt-5 overflow-hidden"><div className="border-b border-slate-100 px-5 py-4"><h2 className="text-[13px] font-semibold">Good-practice checklist</h2><p className="mt-1 text-[10px] text-slate-400">Suggestions to discuss with your IT or security provider.</p></div>{items.map(({icon:Icon,title,description,status,date})=><div key={title} className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-4 last:border-0"><span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-50 text-slate-500"><Icon size={17}/></span><div className="min-w-[220px] flex-1"><div className="text-[12px] font-semibold">{title}</div><div className="mt-1 text-[10px] leading-4 text-slate-400">{description}</div></div><span className="text-[10px] text-slate-400">{date}</span><StatusPill status={status}/></div>)}</section>
    <Link href="/dashboard/settings" className="mt-5 flex items-center gap-1.5 text-[11px] font-semibold text-blue-600">Review workspace settings <ArrowRight size={13}/></Link>
  </main>;
}

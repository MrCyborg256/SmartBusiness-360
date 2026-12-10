import Link from "next/link";
import { ArrowRight, BarChart3, Check, ChevronRight, CircleDollarSign, ShieldCheck, Users, Zap } from "lucide-react";

const features = [
  { icon: BarChart3, title: "See the bigger picture", text: "A clear view of revenue, customers and the work ahead—without wrestling with spreadsheets." },
  { icon: Users, title: "Keep your people in sync", text: "Manage your team and customer relationships in one considered, easy-to-use workspace." },
  { icon: ShieldCheck, title: "Stay security-aware", text: "A practical overview that helps your team build good habits. No monitoring claims, just clarity." }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#17233c]">
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#3978f6] text-white"><BarChart3 size={21}/></span>
          <span className="text-[17px] font-bold tracking-tight">smartbusiness<span className="text-[#3978f6]">360</span></span>
        </Link>
        <nav className="hidden items-center gap-9 text-[13px] font-medium text-slate-500 md:flex">
          <a href="#features" className="hover:text-slate-900">Features</a><a href="#about" className="hover:text-slate-900">About</a><a href="#contact" className="hover:text-slate-900">Contact</a>
        </nav>
        <Link href="/dashboard" className="btn-primary !px-4 !py-2.5">Open dashboard <ArrowRight size={14}/></Link>
      </header>

      <section className="relative overflow-hidden px-6 pb-20 pt-16 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="absolute -right-32 -top-20 h-[520px] w-[520px] rounded-full bg-[#f1f5ff] blur-3xl"/>
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-16 lg:grid-cols-[1fr_1.04fr]">
          <div className="max-w-[570px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[11px] font-semibold text-blue-700"><span className="h-1.5 w-1.5 rounded-full bg-blue-500"/> Built for ambitious South African businesses</div>
            <h1 className="text-[48px] font-semibold leading-[1.07] tracking-[-.055em] sm:text-[62px]">Your business,<br/>in one <span className="text-[#3978f6]">clear view.</span></h1>
            <p className="mt-6 max-w-[490px] text-[16px] leading-7 text-slate-500">People, customers, invoices and insights—thoughtfully brought together so you can spend less time managing and more time moving forward.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/dashboard" className="btn-primary !px-5 !py-3">Explore the workspace <ArrowRight size={15}/></Link>
              <a href="#features" className="btn-secondary !px-5 !py-3">See what&apos;s included</a>
            </div>
            <div className="mt-9 flex items-center gap-5 text-[11px] text-slate-400"><span className="flex items-center gap-1.5"><Check size={13} className="text-emerald-500"/> Made for growing teams</span><span className="flex items-center gap-1.5"><Check size={13} className="text-emerald-500"/> South African Rand</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[590px]">
            <div className="absolute -left-7 top-14 h-24 w-24 rounded-full bg-blue-100/70 blur-2xl"/>
            <div className="relative rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_32px_90px_-40px_rgba(27,54,104,.34)]">
              <div className="flex items-center gap-2 border-b border-slate-100 px-3 pb-3 pt-1"><span className="h-2 w-2 rounded-full bg-[#ff8475]"/><span className="h-2 w-2 rounded-full bg-[#ffc85c]"/><span className="h-2 w-2 rounded-full bg-[#58c995]"/><span className="ml-auto text-[9px] text-slate-400">DEMO WORKSPACE · SAMPLE DATA</span></div>
              <div className="grid grid-cols-[116px_1fr]">
                <div className="border-r border-slate-100 py-5 pr-3"><div className="mb-6 flex items-center gap-1.5 text-[8px] font-bold"><span className="grid h-5 w-5 place-items-center rounded bg-blue-500 text-white"><BarChart3 size={11}/></span> smartbusiness</div>{["Overview","Customers","Invoices","Reports"].map((item,i)=><div key={item} className={`mb-1 rounded px-2 py-2 text-[8px] ${i===0?"bg-blue-50 font-semibold text-blue-600":"text-slate-400"}`}>{item}</div>)}</div>
                <div className="p-4 sm:p-5"><div className="text-[12px] font-semibold">Good morning, Alex <span>✦</span></div><div className="mt-1 text-[8px] text-slate-400">Here&apos;s what&apos;s happening with your business.</div>
                  <div className="mt-4 grid grid-cols-3 gap-2">{[["Revenue","R 248,500","+12.8%"],["Customers","1,284","+8.2%"],["Invoices","R 42,800","12 due"]].map(([label,value,delta])=><div key={label} className="rounded-lg border border-slate-100 p-2.5"><div className="text-[7px] text-slate-400">{label}</div><div className="mt-1 text-[12px] font-bold">{value}</div><div className="mt-1 text-[7px] text-emerald-600">{delta}</div></div>)}</div>
                  <div className="mt-3 rounded-lg border border-slate-100 p-3"><div className="flex justify-between text-[8px] font-semibold"><span>Revenue overview</span><span className="text-slate-400">This year⌄</span></div><svg viewBox="0 0 420 104" className="mt-3 h-[93px] w-full" aria-label="Sample revenue chart"><defs><linearGradient id="landingFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3978f6" stopOpacity=".17"/><stop offset="1" stopColor="#3978f6" stopOpacity="0"/></linearGradient></defs><path d="M0 80 C24 74 28 81 53 60 S82 68 108 52 S143 62 165 44 S200 51 228 33 S262 48 286 27 S321 38 344 19 S386 28 420 6 L420 104 L0 104Z" fill="url(#landingFill)"/><path d="M0 80 C24 74 28 81 53 60 S82 68 108 52 S143 62 165 44 S200 51 228 33 S262 48 286 27 S321 38 344 19 S386 28 420 6" fill="none" stroke="#3978f6" strokeWidth="2.5"/></svg><div className="flex justify-between text-[7px] text-slate-400"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Dec</span></div></div>
                  <div className="mt-3 flex items-center justify-between rounded-lg bg-[#f8faff] px-3 py-2"><div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CircleDollarSign size={12}/></span><span className="text-[8px] font-semibold">Recent activity</span></div><span className="text-[7px] text-slate-400">View all →</span></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg sm:-right-8"><span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-600"><Zap size={17}/></span><span><b className="block text-[11px]">A little more clarity.</b><span className="text-[9px] text-slate-400">A lot more room to grow.</span></span></div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-slate-100 bg-[#fbfcfe] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1240px]"><div className="max-w-[520px]"><div className="eyebrow">One workspace, less busywork</div><h2 className="mt-3 text-3xl font-semibold tracking-tight">Everything you need to run a little smoother.</h2><p className="mt-3 text-sm leading-6 text-slate-500">A considered set of tools for the everyday work of running a growing business.</p></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{features.map(({icon:Icon,title,text})=><article key={title} className="card p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon size={20}/></span><h3 className="mt-5 text-[15px] font-semibold">{title}</h3><p className="mt-2 text-[13px] leading-6 text-slate-500">{text}</p></article>)}</div>
        </div>
      </section>
      <section id="about" className="px-6 py-20 text-center lg:px-10"><div className="mx-auto max-w-[700px]"><div className="eyebrow">A more thoughtful way to work</div><h2 className="mt-3 text-3xl font-semibold tracking-tight">Built for the real rhythm of your business.</h2><p className="mt-4 text-sm leading-6 text-slate-500">SmartBusiness 360 brings your essential business admin into a single, approachable space. Start with a clearer overview, then make it your own as your needs grow.</p><Link href="/dashboard" className="btn-primary mt-7">Take a look inside <ChevronRight size={15}/></Link></div></section>
      <footer id="contact" className="border-t border-slate-100 px-6 py-7 lg:px-10"><div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400"><span>© 2025 SmartBusiness 360. Version 1.0 demonstration.</span><span>Designed for South African small and medium-sized businesses.</span></div></footer>
    </main>
  );
}

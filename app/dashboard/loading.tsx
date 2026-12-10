export default function DashboardLoading() {
  return <main className="content-wrap animate-pulse" aria-label="Loading dashboard">
    <div className="mb-7"><div className="h-3 w-36 rounded bg-slate-200"/><div className="mt-3 h-7 w-56 rounded bg-slate-200"/><div className="mt-2 h-3 w-72 rounded bg-slate-100"/></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[1,2,3,4].map((item)=><div key={item} className="card h-[136px] bg-slate-50 p-5"><div className="h-3 w-24 rounded bg-slate-200"/><div className="mt-5 h-7 w-32 rounded bg-slate-200"/><div className="mt-3 h-3 w-28 rounded bg-slate-100"/></div>)}</div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]"><div className="card h-[330px] bg-slate-50"/><div className="card h-[330px] bg-slate-50"/></div>
  </main>;
}

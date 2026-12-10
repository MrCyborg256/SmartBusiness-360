"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function DashboardError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Dashboard route error:", error);
  }, [error]);

  return <main className="content-wrap"><section className="card mx-auto mt-12 max-w-[520px] px-7 py-10 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-rose-50 text-rose-600"><AlertTriangle size={21}/></span><h1 className="mt-4 text-[18px] font-semibold">This page couldn&apos;t load</h1><p className="mx-auto mt-2 max-w-[360px] text-[12px] leading-5 text-slate-500">Something went wrong while loading this part of your workspace. Your sample data has not been changed.</p>{error.digest && <p className="mt-3 text-[10px] text-slate-400">Reference: {error.digest}</p>}<button onClick={reset} className="btn-primary mt-5"><RefreshCw size={14}/> Try again</button></section></main>;
}

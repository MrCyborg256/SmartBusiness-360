import type { ReactNode } from "react";

export function PageHeading({ title, description, action, eyebrow }: { title: string; description: string; action?: ReactNode; eyebrow?: string }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div>{eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}<h1 className="text-[25px] font-semibold tracking-[-.035em] text-[#17233c]">{title}</h1><p className="mt-1.5 text-[12px] text-slate-500">{description}</p></div>{action}</div>;
}

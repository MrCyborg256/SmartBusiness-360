"use client";

import { useMemo, useState, type FormEvent, type HTMLInputTypeAttribute } from "react";
import { MoreHorizontal, Plus, Search, X } from "lucide-react";
import { StatusPill } from "@/components/ui/status-pill";

export type TableColumn = { key: string; label: string; kind?: "person" | "status" | "money" | "date" | "plain"; secondaryKey?: string };
export type FormField = { key: string; label: string; placeholder: string; type?: HTMLInputTypeAttribute };

export function ManagementTable({ title, description, initialData, columns, fields, addLabel = "Add new", searchPlaceholder = "Search...", filterKey = "status" }:
  { title: string; description: string; initialData: Record<string, string | number>[]; columns: TableColumn[]; fields: FormField[]; addLabel?: string; searchPlaceholder?: string; filterKey?: string }) {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [modalOpen, setModalOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => data.filter((row) => {
    const matchesText = Object.values(row).some((value) => String(value).toLowerCase().includes(search.toLowerCase()));
    return matchesText && (statusFilter === "All statuses" || row[filterKey] === statusFilter);
  }), [data, search, statusFilter, filterKey]);
  const statuses = Array.from(new Set(data.map((row) => String(row[filterKey])).filter(Boolean)));
  const save = (formData: FormData) => {
    const newRow: Record<string, string | number> = {};
    fields.forEach((field) => {
      const value = String(formData.get(field.key) || "");
      newRow[field.key] = field.type === "number" && value ? Number(value) : value;
    });
    newRow.id = `DEMO-${String(data.length + 1).padStart(3, "0")}`;
    if (!newRow.initials && typeof newRow.name === "string") newRow.initials = newRow.name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();
    if (!newRow.color) newRow.color = "sky";
    if (!newRow.status && statuses[0]) newRow.status = statuses[0];
    setData((current) => [newRow, ...current]);
    setNotice("Record added to this demo session.");
    setModalOpen(false);
    window.setTimeout(() => setNotice(""), 3200);
  };
  const displayCell = (row: Record<string, string | number>, column: TableColumn) => {
    const value = row[column.key] ?? "—";
    if (column.kind === "person") return <div className="flex items-center gap-2.5"><span className={`avatar avatar-${row.color || "sky"} !h-8 !w-8`}>{row.initials || String(value).slice(0, 2).toUpperCase()}</span><span><span className="block font-semibold text-slate-700">{value}</span>{column.secondaryKey && <span className="mt-0.5 block text-[10px] text-slate-400">{row[column.secondaryKey]}</span>}</span></div>;
    if (column.kind === "status") return <StatusPill status={String(value)}/>;
    if (column.kind === "money" && typeof value === "number") return new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(value);
    return <span>{value}</span>;
  };
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <label className="relative min-w-[220px] flex-1 sm:max-w-[320px]"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input className="input-control w-full !pl-9" placeholder={searchPlaceholder} value={search} onChange={(event) => setSearch(event.target.value)} aria-label={searchPlaceholder}/></label>
        <div className="flex items-center gap-2"><select className="input-control" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status"><option>All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><button className="btn-primary !py-[11px]" onClick={() => setModalOpen(true)}><Plus size={14}/><span className="hidden sm:inline">{addLabel}</span></button></div>
      </div>
      {notice && <div role="status" className="mb-3 rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-2.5 text-[12px] text-emerald-700">{notice}</div>}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-[13px] font-semibold text-slate-700">{title}</h2><p className="mt-1 text-[10px] text-slate-400">{description}</p></div><span className="text-[10px] text-slate-400">{filtered.length} records</span></div>
        {filtered.length ? <div className="table-wrap"><table className="data-table"><thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}<th className="w-10"/></tr></thead><tbody>{filtered.map((row, index) => <tr key={String(row.id || index)}>{columns.map((column) => <td key={column.key}>{displayCell(row, column)}</td>)}<td><button className="rounded p-1 text-slate-400 hover:bg-slate-100" aria-label={`More actions for ${row.name || row.id}`} onClick={() => setNotice(`Demo action menu for ${row.name || row.customer || row.id}.`)}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div>
          : <div className="py-16 text-center"><div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-slate-50 text-slate-400"><Search size={18}/></div><p className="mt-3 text-[13px] font-semibold text-slate-700">No matching records</p><p className="mt-1 text-[11px] text-slate-400">Try adjusting your search or filters.</p></div>}
        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400"><span>Showing {filtered.length} of {data.length} sample records</span><span>Demonstration data</span></div>
      </div>
      {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}><div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="create-record-title"><div className="flex items-start justify-between"><div><h2 id="create-record-title" className="text-[17px] font-semibold">{addLabel}</h2><p className="mt-1 text-[11px] text-slate-400">Adds a temporary record to this browser session.</p></div><button onClick={() => setModalOpen(false)} aria-label="Close dialog" className="rounded p-1 text-slate-400 hover:bg-slate-100"><X size={17}/></button></div><form onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); save(new FormData(event.currentTarget)); }} className="mt-5 space-y-4">{fields.map((field) => <label key={field.key} className="block"><span className="mb-1.5 block text-[11px] font-semibold text-slate-600">{field.label}</span>{field.key === "status" ? <select name={field.key} className="input-control w-full" defaultValue={statuses[0] || ""}>{statuses.map((status) => <option key={status}>{status}</option>)}</select> : <input name={field.key} type={field.type || "text"} placeholder={field.placeholder} className="input-control w-full" required={field.key === "name" || field.key === "email"}/>}</label>)}<div className="flex justify-end gap-2 border-t border-slate-100 pt-4"><button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="btn-primary">Save record</button></div></form></div></div>}
    </>
  );
}

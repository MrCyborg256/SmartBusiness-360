"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="dashboard-layout"><Sidebar open={menuOpen} onClose={() => setMenuOpen(false)}/><div className="main-area"><Topbar onMenuClick={() => setMenuOpen(true)}/>{children}</div></div>;
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartBusiness 360 | Your business, in one clear view",
  description: "A calmer way to manage your business. People, customers, invoices and insights in one professional workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA" data-scroll-behavior="smooth"><body>{children}</body></html>;
}

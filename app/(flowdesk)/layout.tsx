import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "FlowDesk - Unified Team Execution Platform",
  description: "Bring your teams, tasks, and tools together in FlowDesk. Coordinate complex projects, automate tedious workflows, and align engineering and product teams on one central platform.",
};

export default function FlowdeskLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white font-sans">
        <main className="flex-grow flex flex-col">{children}</main>
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, TestTube, Calculator, FileText, FlaskConical } from "lucide-react";

const sidebarItems = [
  {
    title: "Metotlar",
    href: "/methods",
    icon: LayoutDashboard,
  },
  {
    title: "Validasyon",
    href: "/", // Assuming dashboard is validation focused or main page
    icon: TestTube,
  },
  {
    title: "Ölçüm Belirsizliği",
    href: "/uncertainty",
    icon: Calculator,
  },
  {
    title: "Raporlar",
    href: "/reports",
    icon: FileText,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-white/50 backdrop-blur-xl">
      <div className="flex h-16 items-center border-b px-6">
        <FlaskConical className="mr-2 h-6 w-6 text-blue-600" />
        <span className="text-lg font-bold text-slate-800">SciAnalytics</span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {sidebarItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant={pathname === item.href ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  pathname === item.href
                    ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.title}
              </Button>
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t p-4">
        <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
          <div className="h-8 w-8 rounded-full bg-blue-600"></div>
          <div>
            <p className="text-sm font-medium text-slate-700">Dr. Analist</p>
            <p className="text-xs text-slate-500">Laboratuvar Müdürü</p>
          </div>
        </div>
      </div>
    </div>
  );
}

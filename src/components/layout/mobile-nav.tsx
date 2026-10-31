"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Map, Lightbulb, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Sidebar } from "./sidebar";

const mobileTabs = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Home" },
  { href: "/mapa-lucro", icon: Map, label: "Mapa" },
  { href: "/insights", icon: Lightbulb, label: "Insights" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <>
      <header className="flex h-14 items-center justify-between border-b border-border/40 px-4 md:hidden">
        <span className="font-semibold">LucroClaro</span>
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            }
          />
          <SheetContent side="left" className="w-64 p-0">
            <Sidebar />
          </SheetContent>
        </Sheet>
      </header>
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-border/40 bg-background/95 backdrop-blur md:hidden">
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-1 flex-col items-center gap-1 py-2 text-xs ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="h-5 w-5" />
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

"use client";

import Link from "next/link";
import { Bell, BriefcaseBusiness, LayoutDashboard, Menu, Send, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/jobs", label: "Jobs", icon: BriefcaseBusiness },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin", label: "Admin", icon: Bell }
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-gradient-to-br from-primaryBlue to-successGreen font-black text-white shadow-glow">
            JV
          </span>
          <span className="text-base font-bold tracking-normal text-white">JobsVilla</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="secondary" size="sm">
            <Link href={process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/jobsvilla"}>
              <Send className="h-4 w-4" />
              Telegram
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/login">
              <UserRound className="h-4 w-4" />
              Login
            </Link>
          </Button>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-slate-200 md:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

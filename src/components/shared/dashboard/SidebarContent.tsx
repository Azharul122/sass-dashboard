"use client";

import Link from "next/link";
import { NavItem } from "./NavItems";
import { navigation } from "@/lib/nevigations";


export function SidebarContent() {
  return (
    <div className="flex flex-col h-full bg-primary-bg text-white">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/15">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-brand font-black text-sm">S</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            Sellzy
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5 scrollbar-hide ">
        {navigation.map((section, si) => (
          <div key={si} className="space-y-0.5">
            {section.title && (
              <p className="px-4 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-primary-text">
                {section.title}
              </p>
            )}
            {section.items.map((item) => (
              <NavItem key={item.label} item={item} />
            ))}
          </div>
        ))}
      </nav>

      {/* Bottom user hint */}
      <div className="px-5 py-4 border-t border-white/15">
        <p className="text-white/40 text-xs text-center">Sellzy v2.1.0</p>
      </div>
    </div>
  );
}
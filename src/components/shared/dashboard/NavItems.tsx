"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import type { NavItem as NavItemType } from "@/lib/nevigations";

interface NavItemProps {
  item: NavItemType;
  depth?: number;
}

export function NavItem({ item, depth = 0 }: NavItemProps) {
  const pathname = usePathname();
  const Icon = item.icon;

  const isChildActive = item.children?.some((c) =>
    c.href ? pathname === c.href || pathname.startsWith(c.href + "/") : false
  );
  const isActive = item.href
    ? pathname === item.href || pathname.startsWith(item.href + "/")
    : false;

  const [open, setOpen] = useState(isChildActive || isActive);

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen((o) => !o)}
          className={clsx(
            "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
            depth === 0 ? "" : " pl-8",
            (isActive || isChildActive)
              ? ""
              : ""
          )}
        >
          {Icon && <Icon size={18} className="shrink-0" />}
          <span className="flex-1 text-left">{item.label}</span>
          {item.badge && (
            <span className="bg-amber-400 text-brand-dark text-xs font-bold px-1.5 py-0.5 rounded-full mr-1">
              {item.badge}
            </span>
          )}
          <ChevronDown
            size={15}
            className={clsx(
              "shrink-0 transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>
        {open && (
          <div className="mt-0.5 ml-4 pl-4 border-l border-white/15 space-y-0.5">
            {item.children.map((child) => (
              <NavItem key={child.label} item={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href!}
      className={clsx(
        "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
        depth === 0 ? "" : "",
        isActive
          ? "bg-white text-secondary font-semibold shadow-sm"
          : "hover:bg-white/10 hover:text-white"
      )}
    >
      {Icon && <Icon size={18} className="shrink-0" />}
      <span className="flex-1">{item.label}</span>
      {item.badge && (
        <span className="bg-amber-400 text-brand-dark text-xs font-bold px-1.5 py-0.5 rounded-full">
          {item.badge}
        </span>
      )}
    </Link>
  );
}
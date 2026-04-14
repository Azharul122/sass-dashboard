"use client";

import { useState } from "react";
import { Menu, Search, Bell, MessageSquare, ChevronDown } from "lucide-react";
import { Drawer } from "./Drawer";

const languages = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "ko", label: "KO", flag: "🇰🇷" },
  { code: "fr", label: "FR", flag: "🇫🇷" },
];

export function Topbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lang, setLang] = useState(languages[0]);
  const [langOpen, setLangOpen] = useState(false);

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-100 flex items-center px-4 gap-3 sticky top-0 z-30">
        {/* Hamburger - mobile only */}
        <button
          onClick={() => setDrawerOpen(true)}
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-600 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="flex items-center gap-2.5 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-200 focus-within:border-brand focus-within:bg-white transition-all">
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors text-sm text-gray-700"
            >
              <span className="text-base">{lang.flag}</span>
              <span className="font-medium hidden sm:block">{lang.label}</span>
              <ChevronDown size={14} className="text-gray-400" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1.5 bg-white rounded-xl shadow-lg border border-gray-100 py-1 w-32 z-50">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l); setLangOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Messages */}
          <button className="relative p-2.5 rounded-xl hover:bg-gray-100 text-gray-600 transition-colors">
            <MessageSquare size={19} />
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-brand text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              5
            </span>
          </button>

          {/* Notifications */}
          <button className="relative p-2.5 rounded-xl hover:bg-gray-100 text-gray-600 transition-colors">
            <Bell size={19} />
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              8
            </span>
          </button>

          {/* Divider */}
          <div className="w-px h-8 bg-gray-200 mx-1" />

          {/* User */}
          <button className="flex items-center gap-2.5 pl-1 pr-2 py-1.5 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white text-sm font-bold shrink-0">
              JS
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-gray-800 leading-tight">John Smith</p>
              <p className="text-[11px] text-gray-500">Master</p>
            </div>
            <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer via createPortal */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
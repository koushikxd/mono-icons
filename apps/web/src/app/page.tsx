"use client";

import { useState } from "react";
import {
  HomeNormal, HomeMono, HomeAnimated,
  UserNormal, UserMono, UserAnimated,
  SettingsNormal, SettingsMono, SettingsAnimated,
  FolderNormal, FolderMono, FolderAnimated,
  TerminalNormal, TerminalMono, TerminalAnimated,
  BellNormal, BellMono, BellAnimated,
  MessageNormal, MessageMono, MessageAnimated,
  SearchNormal, SearchMono, SearchAnimated,
  CloudNormal, CloudMono, CloudAnimated,
  LockNormal, LockMono, LockAnimated
} from "@mono-icons/react";

type Variant = 'normal' | 'mono' | 'animated';

export default function Home() {
  const [activeVariant, setActiveVariant] = useState<Variant>('animated');

  const icons = [
    { name: "Home", normal: HomeNormal, mono: HomeMono, animated: HomeAnimated },
    { name: "User", normal: UserNormal, mono: UserMono, animated: UserAnimated },
    { name: "Settings", normal: SettingsNormal, mono: SettingsMono, animated: SettingsAnimated },
    { name: "Folder", normal: FolderNormal, mono: FolderMono, animated: FolderAnimated },
    { name: "Terminal", normal: TerminalNormal, mono: TerminalMono, animated: TerminalAnimated },
    { name: "Bell", normal: BellNormal, mono: BellMono, animated: BellAnimated },
    { name: "Message", normal: MessageNormal, mono: MessageMono, animated: MessageAnimated },
    { name: "Search", normal: SearchNormal, mono: SearchMono, animated: SearchAnimated },
    { name: "Cloud", normal: CloudNormal, mono: CloudMono, animated: CloudAnimated },
    { name: "Lock", normal: LockNormal, mono: LockMono, animated: LockAnimated },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] p-8 font-sans flex flex-col items-center justify-center">
      <div className="max-w-5xl w-full">
        <header className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#222] pb-8">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-white mb-3">Mono Icons</h1>
            <p className="text-[#888] text-sm max-w-md leading-relaxed">
              A premium, highly-crafted icon library featuring three distinct architectural tiers: smooth Apple-like curves, sharp geometric terminals, and interactive micro-animations.
            </p>
          </div>
          
          <div className="flex bg-[#111] p-1 rounded-lg border border-[#222]">
            {(['normal', 'mono', 'animated'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setActiveVariant(v)}
                className={`px-4 py-2 text-xs font-medium rounded-md capitalize transition-all ${
                  activeVariant === v 
                    ? 'bg-[#222] text-white shadow-sm' 
                    : 'text-[#666] hover:text-[#AAA]'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {icons.map((icon) => {
            const ActiveIcon = icon[activeVariant];
            const isMono = activeVariant === 'mono';
            
            return (
              <div 
                key={icon.name} 
                className={`flex flex-col items-center justify-center p-8 border bg-[#111] hover:bg-[#151515] transition-all cursor-pointer group ${
                  isMono ? 'rounded-none border-[#222] hover:border-[#444]' : 'rounded-2xl border-[#1A1A1A] hover:border-[#333]'
                }`}
              >
                <div className="mb-5 text-[#888] group-hover:text-white transition-colors duration-300">
                  <ActiveIcon size={32} strokeWidth={1.5} />
                </div>
                <span className={`text-[11px] text-[#555] group-hover:text-[#999] transition-colors ${isMono ? 'font-mono' : 'font-medium'}`}>
                  {icon.name}
                </span>
              </div>
            );
          })}
        </div>
        
        <footer className="mt-20 pt-8 border-t border-[#1A1A1A] text-center text-xs text-[#555]">
          <p>Hover over the animated icons to see the micro-interactions.</p>
        </footer>
      </div>
    </div>
  );
}
'use client';

import React from 'react';
import { Bell, Search, UserCheck, ChevronDown, Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="h-16 border-b border-dios-border bg-dios-card/80 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-30">
      {/* Search & Global Filter */}
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search accounts, decisions, knowledge playbooks..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg bg-slate-900/80 border border-dios-border text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors"
          />
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-6">
        {/* Domain Badge Selector */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-300">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Domain: Enterprise SaaS Success</span>
          <ChevronDown className="w-3 h-3 text-indigo-400 ml-1" />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg bg-slate-900/80 border border-dios-border text-slate-400 hover:text-slate-200 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-dios-border">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-xs font-bold text-white shadow-md">
            VP
          </div>
          <div className="text-left hidden md:block">
            <p className="text-xs font-semibold text-slate-200">Victoria Smith</p>
            <p className="text-[10px] text-slate-400">VP Customer Success</p>
          </div>
        </div>
      </div>
    </header>
  );
}

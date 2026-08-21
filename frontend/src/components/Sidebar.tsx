'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, BrainCircuit, Lightbulb, Activity, Settings, ShieldCheck } from 'lucide-react';

const navItems = [
  { name: 'Executive Overview', href: '/', icon: LayoutDashboard },
  { name: 'Customer 360', href: '/customer-360', icon: Users },
  { name: 'Decision Center', href: '/decision-center', icon: BrainCircuit },
  { name: 'Recommendation Center', href: '/recommendation-center', icon: Lightbulb },
  { name: 'Agent Observability', href: '/agent-monitor', icon: Activity },
  { name: 'Admin & Knowledge', href: '/admin', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-dios-card border-r border-dios-border flex flex-col justify-between h-screen sticky top-0 z-40">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-dios-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-wide text-white flex items-center gap-1.5">
              DIOS <span className="text-xs px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">OS</span>
            </h1>
            <p className="text-xs text-slate-400">Decision Intelligence Platform</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm shadow-blue-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-4 m-4 rounded-xl bg-slate-900/60 border border-dios-border">
        <div className="flex items-center gap-2 mb-2 text-xs text-emerald-400 font-semibold">
          <ShieldCheck className="w-4 h-4" /> Swarm Engine Online
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Domain: <span className="text-slate-200">SaaS Customer Success</span>
        </p>
      </div>
    </aside>
  );
}

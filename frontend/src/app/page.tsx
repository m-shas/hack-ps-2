'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCustomers, CustomerDTO } from '@/lib/api';
import { TrendingUp, TrendingDown, ShieldAlert, ArrowRight, Activity, Zap, Layers } from 'lucide-react';

export default function ExecutiveDashboard() {
  const [customers, setCustomers] = useState<CustomerDTO[]>([]);

  useEffect(() => {
    getCustomers().then(setCustomers);
  }, []);

  const totalArr = customers.reduce((acc, c) => acc + c.arr, 0);
  const avgHealth = customers.length ? customers.reduce((acc, c) => acc + c.health_score, 0) / customers.length : 0;
  const criticalAccounts = customers.filter(c => c.health_score < 60);

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900/80 p-8 border border-blue-500/20 shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-4 border border-blue-500/30">
            <Zap className="w-3.5 h-3.5" /> Autonomous Intelligence Active
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
            Decision Intelligence OS (DIOS)
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            Transform fragmented customer interactions, product telemetry, and organizational playbooks into explainable Next Best Actions.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/decision-center"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2"
            >
              Launch Decision Studio <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/recommendation-center"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              View HITL Approvals
            </Link>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl">
          <p className="text-xs font-medium text-slate-400 mb-1">Managed Enterprise ARR</p>
          <h3 className="text-2xl font-bold text-white">${(totalArr / 1000000).toFixed(2)}M</h3>
          <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400 font-medium">
            <TrendingUp className="w-3.5 h-3.5" /> +14.2% YoY Growth
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <p className="text-xs font-medium text-slate-400 mb-1">Average Health Index</p>
          <h3 className="text-2xl font-bold text-white">{avgHealth.toFixed(1)} / 100</h3>
          <div className="flex items-center gap-1 mt-2 text-xs text-amber-400 font-medium">
            <Activity className="w-3.5 h-3.5" /> Stable Baseline
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <p className="text-xs font-medium text-slate-400 mb-1">Critical Churn Exposure</p>
          <h3 className="text-2xl font-bold text-rose-400">{criticalAccounts.length} Accounts</h3>
          <div className="flex items-center gap-1 mt-2 text-xs text-rose-400 font-medium">
            <ShieldAlert className="w-3.5 h-3.5" /> Needs Immediate Action
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <p className="text-xs font-medium text-slate-400 mb-1">Decision Acceptance Rate</p>
          <h3 className="text-2xl font-bold text-emerald-400">94.2%</h3>
          <div className="flex items-center gap-1 mt-2 text-xs text-emerald-400 font-medium">
            <Layers className="w-3.5 h-3.5" /> Continuous Learning Active
          </div>
        </div>
      </div>

      {/* Enterprise Account Table */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-white">Active Account Portfolios</h3>
            <p className="text-xs text-slate-400">Real-time health telemetry & automated decision readiness</p>
          </div>
          <Link href="/customer-360" className="text-xs font-semibold text-blue-400 hover:underline flex items-center gap-1">
            View All 360° Profiles <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-dios-border text-xs text-slate-400 font-medium">
                <th className="py-3 px-4">Account Name</th>
                <th className="py-3 px-4">Tier / Industry</th>
                <th className="py-3 px-4">ARR Value</th>
                <th className="py-3 px-4">Health Index</th>
                <th className="py-3 px-4">Renewal Window</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dios-border text-xs text-slate-200">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 px-4 font-semibold text-white flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${c.health_score < 60 ? 'bg-rose-500' : 'bg-emerald-500'}`}></span>
                    {c.name}
                  </td>
                  <td className="py-4 px-4 text-slate-400">{c.tier} • {c.industry}</td>
                  <td className="py-4 px-4 font-semibold">${(c.arr / 1000).toFixed(0)}k / yr</td>
                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      c.health_score < 60 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}>
                      {c.health_score.toFixed(1)} / 100
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-400">{c.renewal_date}</td>
                  <td className="py-4 px-4 text-right">
                    <Link
                      href={`/decision-center?customer=${c.id}`}
                      className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 border border-blue-500/30 font-medium transition-colors inline-block"
                    >
                      Trigger Intelligence Run
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

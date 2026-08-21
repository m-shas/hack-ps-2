'use client';

import React, { useEffect, useState } from 'react';
import { getCustomers, CustomerDTO } from '@/lib/api';
import { Users, Mail, Building, ShieldAlert, CheckCircle2, Award, Ticket, BarChart3 } from 'lucide-react';

export default function Customer360Page() {
  const [customers, setCustomers] = useState<CustomerDTO[]>([]);
  const [selectedCust, setSelectedCust] = useState<CustomerDTO | null>(null);

  useEffect(() => {
    getCustomers().then(data => {
      setCustomers(data);
      if (data.length) setSelectedCust(data[0]);
    });
  }, []);

  if (!selectedCust) return <div className="p-8 text-slate-400">Loading Enterprise Profiles...</div>;

  const metadata = selectedCust.metadata_json || {};
  const activeSeats = metadata.active_seats_30d || 0;
  const totalSeats = metadata.licensed_seats || 1;
  const usagePct = ((activeSeats / totalSeats) * 100).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
            <Users className="w-7 h-7 text-blue-400" /> Customer 360° Intelligence Hub
          </h1>
          <p className="text-xs text-slate-400">Synthesizing CRM, support telemetry, product analytics, and executive relationships</p>
        </div>

        {/* Account Switcher Tabs */}
        <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-dios-border">
          {customers.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCust(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCust.id === c.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {c.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Profile & Metadata */}
        <div className="glass-panel p-6 rounded-2xl space-y-6">
          <div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {selectedCust.tier}
            </span>
            <h2 className="text-xl font-bold text-white mt-3">{selectedCust.name}</h2>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
              <Building className="w-3.5 h-3.5" /> {selectedCust.industry}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-dios-border text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Contract ARR:</span>
              <span className="font-bold text-white">${selectedCust.arr.toLocaleString()} / yr</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Renewal Date:</span>
              <span className="font-medium text-blue-400">{selectedCust.renewal_date}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Primary Contact:</span>
              <span className="font-medium text-slate-200 flex items-center gap-1">
                <Mail className="w-3 h-3 text-slate-400" /> {selectedCust.contact_email}
              </span>
            </div>
          </div>

          {/* Health Index Box */}
          <div className={`p-4 rounded-xl border ${
            selectedCust.health_score < 60 ? 'bg-rose-500/10 border-rose-500/30 text-rose-300' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Health Index</span>
              {selectedCust.health_score < 60 ? <ShieldAlert className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            </div>
            <div className="text-3xl font-extrabold">{selectedCust.health_score.toFixed(1)} / 100</div>
            <p className="text-[11px] mt-1 opacity-80">
              {selectedCust.health_score < 60 ? 'Critical intervention required. High churn risk.' : 'Account in excellent health with expansion potential.'}
            </p>
          </div>
        </div>

        {/* Right Column: 360 Telemetry Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Usage Telemetry */}
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-blue-400" /> Product Adoption & License Telemetry
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-dios-border">
                <p className="text-xs text-slate-400 mb-1">Licensed Seats</p>
                <p className="text-xl font-bold text-white">{totalSeats.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-dios-border">
                <p className="text-xs text-slate-400 mb-1">Active Seats (30d)</p>
                <p className="text-xl font-bold text-blue-400">{activeSeats.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-dios-border">
                <p className="text-xs text-slate-400 mb-1">Seat Utilization</p>
                <p className={`text-xl font-bold ${Number(usagePct) < 50 ? 'text-rose-400' : 'text-emerald-400'}`}>{usagePct}%</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden p-0.5 border border-slate-700">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  Number(usagePct) < 50 ? 'bg-rose-500' : 'bg-blue-500'
                }`}
                style={{ width: `${usagePct}%` }}
              ></div>
            </div>
          </div>

          {/* Qualitative Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-amber-400" /> Executive Relationship Matrix
              </h4>
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-dios-border">
                  <span className="text-slate-400">Executive Champion:</span>
                  <span className={`font-bold ${metadata.champion_status === 'Left Company' ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {metadata.champion_status}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-dios-border">
                  <span className="text-slate-400">Relationship Maturity:</span>
                  <span className="font-semibold text-slate-200">Tier 2 Strategic Partner</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
                <Ticket className="w-4 h-4 text-rose-400" /> Support Escalation Log
              </h4>
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-dios-border">
                  <span className="text-slate-400">Open Escalations:</span>
                  <span className={`font-bold ${metadata.open_escalations > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {metadata.open_escalations} High-Severity Tickets
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-dios-border">
                  <span className="text-slate-400">Latest NPS Pulse:</span>
                  <span className="font-bold text-amber-400">{metadata.nps_score} / 10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

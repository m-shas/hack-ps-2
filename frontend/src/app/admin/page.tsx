'use client';

import React from 'react';
import { Settings, BookOpen, Sliders, Shield, FileText, Code2 } from 'lucide-react';

const playbooks = [
  { title: 'Enterprise Retention Playbook v4.2', domain: 'SaaS Customer Success', format: 'Vector + Graph Indexed', size: '2.4 MB' },
  { title: 'Executive Alignment SOP', domain: 'SaaS Customer Success', format: 'Vector Indexed', size: '1.1 MB' },
  { title: 'Standard Enterprise SaaS SLA Policy', domain: 'Global Compliance', format: 'SQL + Vector', size: '850 KB' },
  { title: 'Strategic Expansion & Upsell Guide v2.1', domain: 'Sales & Success', format: 'Graph Indexed', size: '3.2 MB' }
];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
          <Settings className="w-7 h-7 text-indigo-400" /> Admin Console & Knowledge Explorer
        </h1>
        <p className="text-xs text-slate-400">Manage hybrid RAG playbooks, rule thresholds, prompt versioning, and enterprise domain configurations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Knowledge Explorer */}
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-blue-400" /> Grounded Enterprise Knowledge Base
          </h3>
          <div className="space-y-3">
            {playbooks.map((pb, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-dios-border flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-indigo-400" /> {pb.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1">Domain: {pb.domain} • Index: <span className="text-blue-300">{pb.format}</span></p>
                </div>
                <span className="text-[10px] px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700 font-mono">
                  {pb.size}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Rule Config */}
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 mb-2">
            <Sliders className="w-5 h-5 text-amber-400" /> Configurable Business Rules Engine
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-dios-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-200">Rule 101: Churn Escalation Guardrail</span>
                <span className="text-emerald-400 font-bold">ACTIVE</span>
              </div>
              <p className="text-slate-400 font-mono text-[11px] bg-slate-950 p-2 rounded border border-slate-800">
                IF Churn_Probability &gt; 0.50 THEN Suppress_Immediate_Upsell() AND Route_To_Executive_Outreach()
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-dios-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-200">Rule 102: Strategic Tier HITL Enforcement</span>
                <span className="text-emerald-400 font-bold">ACTIVE</span>
              </div>
              <p className="text-slate-400 font-mono text-[11px] bg-slate-950 p-2 rounded border border-slate-800">
                IF Account_Tier == 'Enterprise Strategic' THEN Require_Manager_Signoff = True
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

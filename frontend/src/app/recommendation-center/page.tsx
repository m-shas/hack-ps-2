'use client';

import React, { useEffect, useState } from 'react';
import { getCustomers, runDecision, actOnGovernance, RecommendationDTO } from '@/lib/api';
import { Lightbulb, Check, X, ShieldCheck, FileText, UserCheck, Sparkles } from 'lucide-react';

export default function RecommendationCenterPage() {
  const [recommendations, setRecommendations] = useState<RecommendationDTO[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  useEffect(() => {
    // Generate initial recommendations to populate the governance queue cleanly
    runDecision('cust-acme-corp', 'Automated Renewal Governance Audit').then(res => {
      setRecommendations(res.recommendations);
      setLoading(false);
    });
  }, []);

  const handleAction = async (recId: string, action: 'APPROVE' | 'REJECT') => {
    await actOnGovernance(recId, action);
    setRecommendations(prev => prev.map(r => r.id === recId ? { ...r, status: action === 'APPROVE' ? 'APPROVED' : 'REJECTED' } : r));
    setFeedbackMsg(`Action logged cleanly. Learning Agent updated decision weight scoring ($w_i$) based on manager ${action.toLowerCase()}.`);
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
          <Lightbulb className="w-7 h-7 text-amber-400" /> Recommendation & Governance Center
        </h1>
        <p className="text-xs text-slate-400">Human-in-the-Loop (HITL) approval queue for high-impact enterprise Next Best Actions</p>
      </div>

      {feedbackMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" /> {feedbackMsg}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-slate-400">Loading Governance Queue...</div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {recommendations.map((rec) => (
            <div key={rec.id} className="glass-panel p-6 rounded-2xl border-slate-700/60 hover:border-blue-500/40 transition-all space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                      {rec.priority}
                    </span>
                    <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                      Owner: {rec.owner_role}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{rec.action_title}</h3>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {rec.status === 'PENDING' ? (
                    <>
                      <button
                        onClick={() => handleAction(rec.id, 'APPROVE')}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-1.5"
                      >
                        <Check className="w-4 h-4" /> Approve Action
                      </button>
                      <button
                        onClick={() => handleAction(rec.id, 'REJECT')}
                        className="px-4 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-all flex items-center gap-1.5"
                      >
                        <X className="w-4 h-4" /> Reject
                      </button>
                    </>
                  ) : (
                    <span className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                      rec.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                    }`}>
                      {rec.status === 'APPROVED' ? '✓ APPROVED & SIGNED OFF' : '✗ REJECTED'}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-dios-border">
                {rec.action_description}
              </p>

              {/* Impact Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/40 border border-dios-border">
                  <span className="text-slate-400">Expected ROI:</span>
                  <p className="font-bold text-emerald-400 mt-0.5">{rec.expected_roi}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/40 border border-dios-border">
                  <span className="text-slate-400">Required Effort:</span>
                  <p className="font-semibold text-slate-200 mt-0.5">{rec.required_effort}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/40 border border-dios-border">
                  <span className="text-slate-400">Confidence Metric:</span>
                  <p className="font-bold text-blue-400 mt-0.5">{(rec.confidence_score * 100).toFixed(0)}% Statistical Certainty</p>
                </div>
              </div>

              {/* Citations */}
              <div className="pt-4 border-t border-dios-border flex items-center gap-2 text-xs text-slate-400">
                <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Grounded Citations:</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {rec.evidence_citations.map((cite, cIdx) => (
                    <span key={cIdx} className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[11px]">
                      {cite}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

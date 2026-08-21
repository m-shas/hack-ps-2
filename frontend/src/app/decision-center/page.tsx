'use client';

import React, { useEffect, useState } from 'react';
import { getCustomers, runDecision, CustomerDTO, DecisionResponseDTO } from '@/lib/api';
import { BrainCircuit, Play, CheckCircle, Clock, Cpu, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';

export default function DecisionCenterPage() {
  const [customers, setCustomers] = useState<CustomerDTO[]>([]);
  const [selectedCustId, setSelectedCustId] = useState<string>('');
  const [triggerEvent, setTriggerEvent] = useState<string>('Automated Renewal Risk & Health Assessment');
  const [loading, setLoading] = useState<boolean>(false);
  const [decisionResult, setDecisionResult] = useState<DecisionResponseDTO | null>(null);

  useEffect(() => {
    getCustomers().then(data => {
      setCustomers(data);
      if (data.length) setSelectedCustId(data[0].id);
    });
  }, []);

  const handleRunDecision = async () => {
    if (!selectedCustId) return;
    setLoading(true);
    setDecisionResult(null);
    try {
      const res = await runDecision(selectedCustId, triggerEvent);
      setDecisionResult(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
          <BrainCircuit className="w-7 h-7 text-indigo-400" /> Decision Intelligence Studio
        </h1>
        <p className="text-xs text-slate-400">Trigger multi-agent planner cycles, run Monte Carlo outcome simulations, and inspect execution DAG traces</p>
      </div>

      {/* Trigger Studio Box */}
      <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 shadow-lg shadow-blue-500/5">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-400" /> Trigger Decision Execution Blueprint
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Select Target Account</label>
            <select
              value={selectedCustId}
              onChange={e => setSelectedCustId(e.target.value)}
              className="w-full p-3 text-xs rounded-xl bg-slate-900 border border-dios-border text-slate-100 focus:outline-none focus:border-blue-500"
            >
              {customers.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} (${(c.arr / 1000).toFixed(0)}k ARR • Health: {c.health_score.toFixed(0)})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-2">Trigger Event / Context Reason</label>
            <input
              type="text"
              value={triggerEvent}
              onChange={e => setTriggerEvent(e.target.value)}
              className="w-full p-3 text-xs rounded-xl bg-slate-900 border border-dios-border text-slate-100 focus:outline-none focus:border-blue-500"
              placeholder="e.g. Executive Champion Left Company or Renewal in 60 Days"
            />
          </div>
        </div>

        <button
          onClick={handleRunDecision}
          disabled={loading}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-xl shadow-blue-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Cpu className="w-4 h-4 animate-spin text-white" /> Executing 12-Agent Swarm Pipeline...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" /> Execute Autonomous Decision Swarm
            </>
          )}
        </button>
      </div>

      {/* Results View */}
      {decisionResult && (
        <div className="space-y-8 animate-fadeIn">
          {/* Status Header */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 border-emerald-500/30 bg-emerald-500/5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-2 border border-emerald-500/30">
                <CheckCircle className="w-3.5 h-3.5" /> Execution Cycle Complete
              </div>
              <h2 className="text-xl font-bold text-white">Decision ID: {decisionResult.decision_id}</h2>
              <p className="text-xs text-slate-400">Target: <span className="text-slate-200 font-semibold">{decisionResult.customer_name}</span> • Status: <span className="text-indigo-400 font-semibold">{decisionResult.status}</span></p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Average Swarm Confidence</p>
              <p className="text-3xl font-extrabold text-emerald-400">{(decisionResult.confidence_score * 100).toFixed(1)}%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Agent Trace Logs */}
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                <Cpu className="w-5 h-5 text-blue-400" /> Multi-Agent Execution Telemetry
              </h3>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {decisionResult.agent_logs.map((log, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-dios-border hover:border-blue-500/40 transition-colors space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-400 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-[10px] text-blue-300">{log.step_number}</span>
                        {log.agent_name}
                      </span>
                      <span className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {log.execution_time_ms.toFixed(1)}ms
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 font-mono bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 leading-relaxed">
                      {log.thought_process}
                    </p>
                    {log.output_summary && (
                      <p className="text-[11px] text-emerald-400 font-semibold">
                        ➜ Output: {log.output_summary}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Recommendations & Scenario Simulations */}
            <div className="space-y-6">
              {decisionResult.recommendations.map((rec, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border-blue-500/30 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {rec.priority}
                      </span>
                      <h4 className="text-base font-bold text-white mt-2">{rec.action_title}</h4>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                      {rec.expected_roi}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{rec.action_description}</p>

                  {/* Scenario Simulation Box */}
                  {rec.simulations && rec.simulations.length > 0 && (
                    <div className="pt-4 border-t border-dios-border">
                      <h5 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Monte Carlo Scenario Simulations
                      </h5>
                      <div className="space-y-2">
                        {rec.simulations.map((sim, sIdx) => (
                          <div key={sIdx} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs flex items-center justify-between gap-4">
                            <div>
                              <p className="font-semibold text-slate-200">{sim.scenario_name}</p>
                              <p className="text-[11px] text-slate-400">{sim.details}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${sim.risk_factor === 'LOW' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                                Risk: {sim.risk_factor}
                              </span>
                              <p className="text-xs font-bold text-white mt-1">{(sim.predicted_retention_rate * 100).toFixed(0)}% Retention</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

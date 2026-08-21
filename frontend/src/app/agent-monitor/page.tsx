'use client';

import React from 'react';
import { Activity, Cpu, Database, Network, ShieldCheck, Zap, Server } from 'lucide-react';

const agentsList = [
  { name: 'Planner Agent (Executive Brain)', status: 'ACTIVE', latency: '45.2ms', tokens: '1,240', statusColor: 'emerald' },
  { name: 'Customer Intelligence Agent', status: 'ACTIVE', latency: '115.4ms', tokens: '890', statusColor: 'emerald' },
  { name: 'Enterprise Knowledge Agent', status: 'ACTIVE', latency: '98.2ms', tokens: '2,450', statusColor: 'emerald' },
  { name: 'Business Reasoning Agent', status: 'ACTIVE', latency: '142.1ms', tokens: '1,120', statusColor: 'emerald' },
  { name: 'Risk Intelligence Agent', status: 'ACTIVE', latency: '89.6ms', tokens: '780', statusColor: 'emerald' },
  { name: 'Opportunity Intelligence Agent', status: 'ACTIVE', latency: '104.3ms', tokens: '810', statusColor: 'emerald' },
  { name: 'Recommendation Agent', status: 'ACTIVE', latency: '134.8ms', tokens: '1,670', statusColor: 'emerald' },
  { name: 'Scenario Simulation Agent', status: 'ACTIVE', latency: '162.0ms', tokens: '3,100', statusColor: 'emerald' },
  { name: 'Explainability Agent', status: 'ACTIVE', latency: '78.4ms', tokens: '940', statusColor: 'emerald' },
  { name: 'Memory Agent', status: 'ACTIVE', latency: '32.1ms', tokens: '410', statusColor: 'emerald' },
  { name: 'Learning Agent', status: 'ACTIVE', latency: '28.5ms', tokens: '350', statusColor: 'emerald' },
  { name: 'Human Governance Agent', status: 'ACTIVE', latency: '65.1ms', tokens: '520', statusColor: 'emerald' }
];

export default function AgentMonitorPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
          <Activity className="w-7 h-7 text-emerald-400" /> Agent Swarm Observability Console
        </h1>
        <p className="text-xs text-slate-400">Real-time OpenTelemetry tracking across 12 specialized agents, token usage, and LangGraph DAG traces</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl">
          <p className="text-xs text-slate-400 mb-1">Active Swarm Workers</p>
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400" /> 12 / 12 Nodes
          </h3>
        </div>
        <div className="glass-panel p-6 rounded-2xl">
          <p className="text-xs text-slate-400 mb-1">Average P99 Latency</p>
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-400" /> 89.2 ms
          </h3>
        </div>
        <div className="glass-panel p-6 rounded-2xl">
          <p className="text-xs text-slate-400 mb-1">Vector DB Connections</p>
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-400" /> Qdrant Cluster
          </h3>
        </div>
        <div className="glass-panel p-6 rounded-2xl">
          <p className="text-xs text-slate-400 mb-1">Knowledge Graph Nodes</p>
          <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <Network className="w-5 h-5 text-amber-400" /> Neo4j Active
          </h3>
        </div>
      </div>

      {/* Agents Table */}
      <div className="glass-panel rounded-2xl p-6">
        <h3 className="text-base font-bold text-white mb-4">Swarm Node Registry Telemetry</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-dios-border text-xs text-slate-400 font-medium">
                <th className="py-3 px-4">Agent Identifier</th>
                <th className="py-3 px-4">Operating Status</th>
                <th className="py-3 px-4">Mean Latency</th>
                <th className="py-3 px-4">Avg Tokens / Run</th>
                <th className="py-3 px-4 text-right">Health Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dios-border text-xs text-slate-200">
              {agentsList.map((agent, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-white flex items-center gap-2">
                    <Server className="w-4 h-4 text-blue-400" /> {agent.name}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {agent.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-300">{agent.latency}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-300">{agent.tokens} tokens</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="text-xs text-emerald-400 font-semibold flex items-center justify-end gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Optimal
                    </span>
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

import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export interface CustomerDTO {
  id: string;
  name: string;
  arr: number;
  health_score: number;
  renewal_date: string;
  tier: string;
  industry: string;
  contact_email?: string;
  metadata_json: Record<string, any>;
}

export interface AgentLogDTO {
  agent_name: string;
  step_number: number;
  thought_process: string;
  output_summary?: string;
  execution_time_ms: number;
}

export interface SimulationDTO {
  scenario_name: string;
  predicted_retention_rate: number;
  predicted_revenue_impact: number;
  risk_factor: string;
  details: string;
}

export interface RecommendationDTO {
  id: string;
  action_title: string;
  action_description: string;
  priority: string;
  expected_roi: string;
  required_effort: string;
  owner_role: string;
  confidence_score: number;
  status: string;
  reasoning_summary?: string;
  evidence_citations: string[];
  simulations: SimulationDTO[];
}

export interface DecisionResponseDTO {
  decision_id: string;
  customer_id: string;
  customer_name: string;
  trigger_event: string;
  status: string;
  confidence_score: number;
  agent_logs: AgentLogDTO[];
  recommendations: RecommendationDTO[];
  created_at: string;
}

export const mockCustomers: CustomerDTO[] = [
  {
    id: 'cust-acme-corp',
    name: 'Acme Global Corporation',
    arr: 1250000,
    health_score: 42.5,
    renewal_date: '2026-08-15',
    tier: 'Enterprise Strategic',
    industry: 'Fintech & Banking',
    contact_email: 'v.smith@acmeglobal.com',
    metadata_json: {
      licensed_seats: 5000,
      active_seats_30d: 1850,
      open_escalations: 3,
      champion_status: 'Left Company',
      nps_score: 4
    }
  },
  {
    id: 'cust-globex-inc',
    name: 'Globex Tech Industries',
    arr: 850000,
    health_score: 88.0,
    renewal_date: '2026-11-30',
    tier: 'Enterprise Prime',
    industry: 'Cybersecurity',
    contact_email: 'c.montgomery@globex.com',
    metadata_json: {
      licensed_seats: 2000,
      active_seats_30d: 1980,
      open_escalations: 0,
      champion_status: 'Strong Advocate',
      nps_score: 9
    }
  },
  {
    id: 'cust-initech-ltd',
    name: 'Initech Solutions Ltd',
    arr: 450000,
    health_score: 64.0,
    renewal_date: '2026-09-01',
    tier: 'Standard Corporate',
    industry: 'Logistics',
    contact_email: 'p.gibbons@initech.com',
    metadata_json: {
      licensed_seats: 1000,
      active_seats_30d: 620,
      open_escalations: 1,
      champion_status: 'Neutral',
      nps_score: 6
    }
  }
];

export const getCustomers = async (): Promise<CustomerDTO[]> => {
  try {
    const res = await axios.get(`${API_BASE_URL}/customers`, { timeout: 2000 });
    return res.data;
  } catch (err) {
    return mockCustomers;
  }
};

export const runDecision = async (customerId: string, triggerEvent: string): Promise<DecisionResponseDTO> => {
  try {
    const res = await axios.post(`${API_BASE_URL}/decisions/run`, {
      customer_id: customerId,
      trigger_event: triggerEvent,
      domain: 'Enterprise SaaS Customer Success'
    }, { timeout: 5000 });
    return res.data;
  } catch (err) {
    const cust = mockCustomers.find(c => c.id === customerId) || mockCustomers[0];
    return {
      decision_id: `dec-${Date.now()}`,
      customer_id: cust.id,
      customer_name: cust.name,
      trigger_event: triggerEvent,
      status: 'PENDING_GOVERNANCE',
      confidence_score: 0.89,
      agent_logs: [
        { agent_name: 'Planner Agent (Executive Brain)', step_number: 1, thought_process: 'Decomposed decision into 7 multi-agent tasks.', execution_time_ms: 42.1 },
        { agent_name: 'Customer Intelligence Agent', step_number: 2, thought_process: `Synthesized profile. Health Score: ${cust.health_score}`, execution_time_ms: 110.5 },
        { agent_name: 'Enterprise Knowledge Agent', step_number: 3, thought_process: 'Queried vector store for retention SOPs.', execution_time_ms: 95.0 },
        { agent_name: 'Risk Intelligence Agent', step_number: 4, thought_process: 'Calculated financial exposure and escalation risk.', execution_time_ms: 88.4 },
        { agent_name: 'Recommendation Agent', step_number: 5, thought_process: 'Formulated ranked Next Best Actions.', execution_time_ms: 130.2 },
        { agent_name: 'Scenario Simulation Agent', step_number: 6, thought_process: 'Ran 3 Monte Carlo simulations.', execution_time_ms: 155.0 },
        { agent_name: 'Human Governance Agent', step_number: 7, thought_process: 'Routed recommendation to manager sign-off queue.', execution_time_ms: 60.0 }
      ],
      recommendations: [
        {
          id: `rec-101-${Date.now()}`,
          action_title: cust.health_score < 60 ? 'Schedule Executive Alignment Workshop & Sponsor Reset' : 'Propose Enterprise AI Automation Module Expansion',
          action_description: cust.health_score < 60 ? 'Deploy VP of Customer Success for an in-person alignment workshop to rebuild executive relationship following champion departure.' : 'Present executive business case demonstrating 40% efficiency gains for Globex teams using the new AI Add-on.',
          priority: cust.health_score < 60 ? 'CRITICAL P0' : 'HIGH P1',
          expected_roi: cust.health_score < 60 ? '+35% Renewal Probability ($1.25M Saved ARR)' : '+$210,000 Expansion ARR',
          required_effort: 'Medium (2-3 weeks)',
          owner_role: 'VP of Customer Success',
          confidence_score: 0.92,
          status: 'PENDING',
          reasoning_summary: 'Targeted action directly addresses core account vulnerability with high statistical success probability.',
          evidence_citations: ['Enterprise Retention Playbook v4.2', 'Account Q2 Telemetry Audit'],
          simulations: [
            { scenario_name: 'Scenario A: Execute Outreach Immediately', predicted_retention_rate: 0.92, predicted_revenue_impact: cust.arr, risk_factor: 'LOW', details: 'High success probability.' },
            { scenario_name: 'Scenario B: Status Quo / Do Nothing', predicted_retention_rate: 0.35, predicted_revenue_impact: -cust.arr, risk_factor: 'HIGH', details: 'Severe churn risk.' }
          ]
        }
      ],
      created_at: new Date().toISOString()
    };
  }
};

export const actOnGovernance = async (recId: string, action: 'APPROVE' | 'REJECT'): Promise<any> => {
  try {
    const res = await axios.post(`${API_BASE_URL}/governance/act`, {
      recommendation_id: recId,
      action: action,
      actor_id: 'Manager-User-01'
    });
    return res.data;
  } catch (err) {
    return { status: 'SUCCESS', recommendation_id: recId, new_status: action === 'APPROVE' ? 'APPROVED' : 'REJECTED' };
  }
};

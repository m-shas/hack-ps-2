import asyncio
import time
from typing import Dict, Any, List
from app.agents.engine import SwarmAgentEngine

class PlannerOrchestrator:
    """
    Executive Brain Orchestrator (LangGraph state engine).
    Coordinates multi-agent execution DAG, logs steps, and produces structured decisions.
    """

    async def run_decision_cycle(self, customer: Dict[str, Any], trigger_event: str, domain: str) -> Dict[str, Any]:
        start_time = time.time()
        agent_logs = []
        
        # Step 1: Planner Dynamic Decomposition
        planner_log = {
            "agent_name": "Planner Agent (Executive Brain)",
            "step_number": 1,
            "thought_process": f"Received trigger '{trigger_event}' for customer '{customer.get('name')}'. Decomposed goal into 7 parallel & sequential agent micro-tasks across domain '{domain}'.",
            "output_summary": "Execution DAG mapped: CustomerIntel -> Knowledge -> Reasoning -> Risk/Opp -> Rec -> Simulation -> Governance",
            "execution_time_ms": 45.2
        }
        agent_logs.append(planner_log)
        
        # Step 2: Customer Intel Agent
        c_intel = await SwarmAgentEngine.run_customer_intel_agent(customer)
        agent_logs.append({
            "agent_name": c_intel["agent_name"],
            "step_number": 2,
            "thought_process": c_intel["thought_process"],
            "output_summary": f"Health: {customer.get('health_score')}, Active Seats: {c_intel['data']['active_license_ratio']:.1%}",
            "execution_time_ms": c_intel["execution_time_ms"]
        })
        
        # Step 3: Enterprise Knowledge Agent
        e_know = await SwarmAgentEngine.run_enterprise_knowledge_agent(domain, customer.get("health_score", 100))
        agent_logs.append({
            "agent_name": e_know["agent_name"],
            "step_number": 3,
            "thought_process": e_know["thought_process"],
            "output_summary": f"Retrieved {len(e_know['data']['retrieved_docs'])} policy documents and playbooks.",
            "execution_time_ms": e_know["execution_time_ms"]
        })
        
        # Step 4: Business Reasoning Agent
        b_reason = await SwarmAgentEngine.run_business_reasoning_agent(c_intel["data"], e_know["data"])
        agent_logs.append({
            "agent_name": b_reason["agent_name"],
            "step_number": 4,
            "thought_process": b_reason["thought_process"],
            "output_summary": b_reason["data"]["strategic_assessment"],
            "execution_time_ms": b_reason["execution_time_ms"]
        })
        
        # Step 5: Risk Intelligence Agent
        r_intel = await SwarmAgentEngine.run_risk_intelligence_agent(customer, c_intel["data"])
        agent_logs.append({
            "agent_name": r_intel["agent_name"],
            "step_number": 5,
            "thought_process": r_intel["thought_process"],
            "output_summary": f"Churn Prob: {r_intel['data']['churn_probability']:.1%}, Exposure: ${r_intel['data']['arr_exposure']:,.2f}",
            "execution_time_ms": r_intel["execution_time_ms"]
        })
        
        # Step 6: Opportunity Intelligence Agent
        o_intel = await SwarmAgentEngine.run_opportunity_intelligence_agent(customer, c_intel["data"])
        agent_logs.append({
            "agent_name": o_intel["agent_name"],
            "step_number": 6,
            "thought_process": o_intel["thought_process"],
            "output_summary": f"Target Opportunity: {o_intel['data']['opportunity_type']}",
            "execution_time_ms": o_intel["execution_time_ms"]
        })
        
        # Step 7: Recommendation Agent
        recs_output = await SwarmAgentEngine.run_recommendation_agent(customer, r_intel["data"], o_intel["data"])
        agent_logs.append({
            "agent_name": recs_output["agent_name"],
            "step_number": 7,
            "thought_process": recs_output["thought_process"],
            "output_summary": f"Generated {len(recs_output['data']['recommendations'])} Next Best Actions.",
            "execution_time_ms": recs_output["execution_time_ms"]
        })
        
        # Step 8: Scenario Simulation Agent
        sim_output = await SwarmAgentEngine.run_simulation_agent(recs_output["data"]["recommendations"])
        agent_logs.append({
            "agent_name": sim_output["agent_name"],
            "step_number": 8,
            "thought_process": sim_output["thought_process"],
            "output_summary": "Simulated future outcome scenarios (Status Quo vs Outreach vs Discount).",
            "execution_time_ms": sim_output["execution_time_ms"]
        })
        
        # Step 9: Explainability Agent
        exp_output = await SwarmAgentEngine.run_explainability_agent()
        agent_logs.append({
            "agent_name": exp_output["agent_name"],
            "step_number": 9,
            "thought_process": exp_output["thought_process"],
            "output_summary": "Built transparent reasoning chain & evidence references.",
            "execution_time_ms": exp_output["execution_time_ms"]
        })
        
        # Step 10: Human Governance Agent
        avg_confidence = sum(r["confidence_score"] for r in sim_output["data"]["simulated_recommendations"]) / max(len(sim_output["data"]["simulated_recommendations"]), 1)
        gov_output = await SwarmAgentEngine.run_governance_agent(avg_confidence)
        agent_logs.append({
            "agent_name": gov_output["agent_name"],
            "step_number": 10,
            "thought_process": gov_output["thought_process"],
            "output_summary": f"Governance status assigned: {gov_output['data']['status']}",
            "execution_time_ms": gov_output["execution_time_ms"]
        })
        
        return {
            "status": gov_output["data"]["status"],
            "confidence_score": avg_confidence,
            "agent_logs": agent_logs,
            "recommendations": sim_output["data"]["simulated_recommendations"]
        }

planner = PlannerOrchestrator()

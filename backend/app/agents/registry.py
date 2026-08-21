from typing import Dict, Any, List

class AgentRegistry:
    def __init__(self):
        self._agents = {}
        self._tools = {}

    def register_agent(self, name: str, description: str, domain: str = "Global"):
        self._agents[name] = {
            "name": name,
            "description": description,
            "domain": domain,
            "status": "ACTIVE"
        }

    def register_tool(self, name: str, description: str, agent_owner: str):
        self._tools[name] = {
            "name": name,
            "description": description,
            "agent_owner": agent_owner
        }

    def list_agents(self) -> List[Dict[str, Any]]:
        return list(self._agents.values())

    def list_tools(self) -> List[Dict[str, Any]]:
        return list(self._tools.values())

registry = AgentRegistry()
# Pre-register enterprise agents
registry.register_agent("Planner Agent", "Executive Brain orchestrating task decomposition and agent swarm execution.")
registry.register_agent("Customer Intelligence Agent", "Synthesizes 360-degree customer metrics, usage data, and relationship sentiment.")
registry.register_agent("Enterprise Knowledge Agent", "Performs hybrid RAG over contracts, SOPs, and product playbooks.")
registry.register_agent("Business Reasoning Agent", "Evaluates strategic alignment, revenue impact, and adoption maturity.")
registry.register_agent("Risk Intelligence Agent", "Calculates churn probability, escalation risk, and revenue exposure.")
registry.register_agent("Opportunity Intelligence Agent", "Discovers upsell, expansion, and executive alignment opportunities.")
registry.register_agent("Recommendation Agent", "Generates ranked, prioritized Next Best Actions.")
registry.register_agent("Explainability Agent", "Constructs transparent reasoning chains and evidence citations.")
registry.register_agent("Scenario Simulation Agent", "Runs what-if outcome simulations across future scenarios.")
registry.register_agent("Memory Agent", "Retrieves and persists contextual decision memory.")
registry.register_agent("Learning Agent", "Updates decision weights from historical manager approvals and outcomes.")
registry.register_agent("Human Governance Agent", "Enforces corporate policy checks and manages managerial sign-offs.")

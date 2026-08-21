from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class CustomerProfileDTO(BaseModel):
    id: str
    name: str
    arr: float
    health_score: float
    renewal_date: Optional[str]
    tier: str
    industry: str
    contact_email: Optional[str]
    metadata_json: Dict[str, Any]

class AgentLogDTO(BaseModel):
    agent_name: str
    step_number: int
    thought_process: str
    output_summary: Optional[str]
    execution_time_ms: float

class SimulationResultDTO(BaseModel):
    scenario_name: str
    predicted_retention_rate: float
    predicted_revenue_impact: float
    risk_factor: str
    details: str

class RecommendationDTO(BaseModel):
    id: str
    action_title: str
    action_description: str
    priority: str
    expected_roi: str
    required_effort: str
    owner_role: str
    confidence_score: float
    status: str
    reasoning_summary: Optional[str]
    evidence_citations: List[str]
    simulations: List[SimulationResultDTO] = []

class DecisionRunRequest(BaseModel):
    customer_id: str
    trigger_event: str = "Automated Health Audit & Renewal Assessment"
    domain: str = "Enterprise SaaS Customer Success"

class DecisionResponse(BaseModel):
    decision_id: str
    customer_id: str
    customer_name: str
    trigger_event: str
    status: str
    confidence_score: float
    agent_logs: List[AgentLogDTO]
    recommendations: List[RecommendationDTO]
    created_at: datetime

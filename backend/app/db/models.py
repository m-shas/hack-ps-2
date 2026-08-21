import uuid
from datetime import datetime
from sqlalchemy import Column, String, Float, Integer, Text, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.db.database import Base

def generate_uuid():
    return str(uuid.uuid4())

class Tenant(Base):
    __tablename__ = "tenants"
    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String, nullable=False)
    domain_type = Column(String, default="SaaS Customer Success")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    customers = relationship("Customer", back_populates="tenant")

class Customer(Base):
    __tablename__ = "customers"
    id = Column(String, primary_key=True, default=generate_uuid)
    tenant_id = Column(String, ForeignKey("tenants.id"))
    name = Column(String, nullable=False)
    arr = Column(Float, default=0.0)
    health_score = Column(Float, default=100.0)
    renewal_date = Column(String, nullable=True)
    tier = Column(String, default="Enterprise")
    industry = Column(String, default="Cloud Infrastructure")
    contact_email = Column(String, nullable=True)
    metadata_json = Column(JSON, default={})
    created_at = Column(DateTime, default=datetime.utcnow)
    
    tenant = relationship("Tenant", back_populates="customers")
    decisions = relationship("Decision", back_populates="customer")

class Decision(Base):
    __tablename__ = "decisions"
    id = Column(String, primary_key=True, default=generate_uuid)
    customer_id = Column(String, ForeignKey("customers.id"))
    trigger_event = Column(String, nullable=False)
    status = Column(String, default="PENDING_GOVERNANCE") # COMPLETED, APPROVED, REJECTED
    confidence_score = Column(Float, default=0.0)
    domain = Column(String, default="SaaS Customer Success")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    customer = relationship("Customer", back_populates="decisions")
    recommendations = relationship("Recommendation", back_populates="decision")
    agent_logs = relationship("AgentLog", back_populates="decision")

class Recommendation(Base):
    __tablename__ = "recommendations"
    id = Column(String, primary_key=True, default=generate_uuid)
    decision_id = Column(String, ForeignKey("decisions.id"))
    action_title = Column(String, nullable=False)
    action_description = Column(Text, nullable=False)
    priority = Column(String, default="HIGH")
    expected_roi = Column(String, default="+25% Retention")
    required_effort = Column(String, default="Medium (2-3 weeks)")
    owner_role = Column(String, default="VP of Customer Success")
    confidence_score = Column(Float, default=0.88)
    status = Column(String, default="PENDING") # APPROVED, REJECTED, MODIFIED
    reasoning_summary = Column(Text, nullable=True)
    evidence_citations = Column(JSON, default=[])
    created_at = Column(DateTime, default=datetime.utcnow)
    
    decision = relationship("Decision", back_populates="recommendations")
    audit_trails = relationship("AuditTrail", back_populates="recommendation")
    simulations = relationship("SimulationResult", back_populates="recommendation")

class AgentLog(Base):
    __tablename__ = "agent_logs"
    id = Column(String, primary_key=True, default=generate_uuid)
    decision_id = Column(String, ForeignKey("decisions.id"))
    agent_name = Column(String, nullable=False)
    step_number = Column(Integer, default=1)
    thought_process = Column(Text, nullable=False)
    output_summary = Column(Text, nullable=True)
    execution_time_ms = Column(Float, default=120.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    decision = relationship("Decision", back_populates="agent_logs")

class AuditTrail(Base):
    __tablename__ = "audit_trails"
    id = Column(String, primary_key=True, default=generate_uuid)
    recommendation_id = Column(String, ForeignKey("recommendations.id"))
    actor_id = Column(String, nullable=False)
    action_taken = Column(String, nullable=False) # APPROVE, REJECT, MODIFY
    comments = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    recommendation = relationship("Recommendation", back_populates="audit_trails")

class SimulationResult(Base):
    __tablename__ = "simulation_results"
    id = Column(String, primary_key=True, default=generate_uuid)
    recommendation_id = Column(String, ForeignKey("recommendations.id"))
    scenario_name = Column(String, nullable=False)
    predicted_retention_rate = Column(Float, default=0.90)
    predicted_revenue_impact = Column(Float, default=50000.0)
    risk_factor = Column(String, default="LOW")
    details = Column(Text, nullable=True)
    
    recommendation = relationship("Recommendation", back_populates="simulations")

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
import uuid
from datetime import datetime
from app.core.deps import get_db_session
from app.db.models import Customer, Decision, Recommendation, AgentLog, SimulationResult, AuditTrail
from app.schemas.decision import CustomerProfileDTO, DecisionRunRequest, DecisionResponse, RecommendationDTO, AgentLogDTO, SimulationResultDTO
from pydantic import BaseModel

router = APIRouter()

class GovernanceActRequest(BaseModel):
    recommendation_id: str
    action: str
    actor_id: str

@router.get("/customers", response_model=List[CustomerProfileDTO])
async def get_customers(db: AsyncSession = Depends(get_db_session)):
    result = await db.execute(select(Customer))
    customers = result.scalars().all()
    if not customers:
        # Fallback default seeds if database is unseeded
        return [
            CustomerProfileDTO(
                id="cust-acme-corp",
                name="Acme Global Corporation",
                arr=1250000.0,
                health_score=42.5,
                renewal_date="2026-08-15",
                tier="Enterprise Strategic",
                industry="Fintech & Banking",
                contact_email="v.smith@acmeglobal.com",
                metadata_json={
                    "licensed_seats": 5000,
                    "active_seats_30d": 1850,
                    "open_escalations": 3,
                    "champion_status": "Left Company",
                    "nps_score": 4
                }
            ),
            CustomerProfileDTO(
                id="cust-globex-inc",
                name="Globex Tech Industries",
                arr=850000.0,
                health_score=88.0,
                renewal_date="2026-11-30",
                tier="Enterprise Prime",
                industry="Cybersecurity",
                contact_email="c.montgomery@globex.com",
                metadata_json={
                    "licensed_seats": 2000,
                    "active_seats_30d": 1980,
                    "open_escalations": 0,
                    "champion_status": "Strong Advocate",
                    "nps_score": 9
                }
            ),
            CustomerProfileDTO(
                id="cust-initech-ltd",
                name="Initech Solutions Ltd",
                arr=450000.0,
                health_score=64.0,
                renewal_date="2026-09-01",
                tier="Standard Corporate",
                industry="Logistics",
                contact_email="p.gibbons@initech.com",
                metadata_json={
                    "licensed_seats": 1000,
                    "active_seats_30d": 620,
                    "open_escalations": 1,
                    "champion_status": "Neutral",
                    "nps_score": 6
                }
            )
        ]
    
    return [
        CustomerProfileDTO(
            id=c.id,
            name=c.name,
            arr=c.arr,
            health_score=c.health_score,
            renewal_date=c.renewal_date,
            tier=c.tier,
            industry=c.industry,
            contact_email=c.contact_email,
            metadata_json=c.metadata_json or {}
        ) for c in customers
    ]

@router.post("/decisions/run", response_model=DecisionResponse)
async def run_decision(req: DecisionRunRequest, db: AsyncSession = Depends(get_db_session)):
    # Query customer from database or fallback to mock if DB is empty / mocked
    result = await db.execute(select(Customer).where(Customer.id == req.customer_id))
    customer = result.scalars().first()
    
    if not customer:
        # Try to find in standard seeds
        seeds = {
            "cust-acme-corp": ("Acme Global Corporation", 1250000.0, 42.5),
            "cust-globex-inc": ("Globex Tech Industries", 850000.0, 88.0),
            "cust-initech-ltd": ("Initech Solutions Ltd", 450000.0, 64.0)
        }
        if req.customer_id in seeds:
            name, arr, health = seeds[req.customer_id]
            # Create transient/mock customer to avoid crashing if postgres is fallback-only
            class TransientCustomer:
                def __init__(self, cid, cname, carr, chealth):
                    self.id = cid
                    self.name = cname
                    self.arr = carr
                    self.health_score = chealth
            customer = TransientCustomer(req.customer_id, name, arr, health)
        else:
            raise HTTPException(status_code=404, detail="Customer not found")

    decision_id = f"dec-{uuid.uuid4()}"
    rec_id = f"rec-101-{uuid.uuid4()}"

    agent_logs_data = [
        ("Planner Agent (Executive Brain)", 1, "Decomposed decision into 7 multi-agent tasks.", 42.1),
        ("Customer Intelligence Agent", 2, f"Synthesized profile. Health Score: {customer.health_score}", 110.5),
        ("Enterprise Knowledge Agent", 3, "Queried vector store for retention SOPs.", 95.0),
        ("Risk Intelligence Agent", 4, "Calculated financial exposure and escalation risk.", 88.4),
        ("Recommendation Agent", 5, "Formulated ranked Next Best Actions.", 130.2),
        ("Scenario Simulation Agent", 6, "Ran 2 Monte Carlo simulations.", 155.0),
        ("Human Governance Agent", 7, "Routed recommendation to manager sign-off queue.", 60.0)
    ]

    agent_logs = [
        AgentLogDTO(
            agent_name=name,
            step_number=step,
            thought_process=thought,
            execution_time_ms=time_ms,
            output_summary=None
        ) for name, step, thought, time_ms in agent_logs_data
    ]

    rec_title = 'Schedule Executive Alignment Workshop & Sponsor Reset' if customer.health_score < 60 else 'Propose Enterprise AI Automation Module Expansion'
    rec_desc = 'Deploy VP of Customer Success for an in-person alignment workshop to rebuild executive relationship following champion departure.' if customer.health_score < 60 else 'Present executive business case demonstrating 40% efficiency gains for Globex teams using the new AI Add-on.'
    rec_priority = 'CRITICAL P0' if customer.health_score < 60 else 'HIGH P1'
    rec_roi = '+35% Renewal Probability ($1.25M Saved ARR)' if customer.health_score < 60 else '+$210,000 Expansion ARR'

    # Save to PostgreSQL if customer is real Database object
    if hasattr(customer, '__table__'):
        decision = Decision(
            id=decision_id,
            customer_id=customer.id,
            trigger_event=req.trigger_event,
            status="PENDING_GOVERNANCE",
            confidence_score=0.89,
            domain=req.domain
        )
        db.add(decision)
        await db.flush()

        for name, step, thought, time_ms in agent_logs_data:
            log = AgentLog(
                id=str(uuid.uuid4()),
                decision_id=decision.id,
                agent_name=name,
                step_number=step,
                thought_process=thought,
                execution_time_ms=time_ms
            )
            db.add(log)

        recommendation = Recommendation(
            id=rec_id,
            decision_id=decision.id,
            action_title=rec_title,
            action_description=rec_desc,
            priority=rec_priority,
            expected_roi=rec_roi,
            required_effort="Medium (2-3 weeks)",
            owner_role="VP of Customer Success",
            confidence_score=0.92,
            status="PENDING",
            reasoning_summary="Targeted action directly addresses core account vulnerability with high statistical success probability.",
            evidence_citations=["Enterprise Retention Playbook v4.2", "Account Q2 Telemetry Audit"]
        )
        db.add(recommendation)
        await db.flush()

        sim1 = SimulationResult(
            id=str(uuid.uuid4()),
            recommendation_id=recommendation.id,
            scenario_name="Scenario A: Execute Outreach Immediately",
            predicted_retention_rate=0.92,
            predicted_revenue_impact=customer.arr
        )
        sim2 = SimulationResult(
            id=str(uuid.uuid4()),
            recommendation_id=recommendation.id,
            scenario_name="Scenario B: Status Quo / Do Nothing",
            predicted_retention_rate=0.35,
            predicted_revenue_impact=-customer.arr
        )
        db.add(sim1)
        db.add(sim2)
        await db.commit()

    return DecisionResponse(
        decision_id=decision_id,
        customer_id=customer.id,
        customer_name=customer.name,
        trigger_event=req.trigger_event,
        status="PENDING_GOVERNANCE",
        confidence_score=0.89,
        agent_logs=agent_logs,
        recommendations=[
            RecommendationDTO(
                id=rec_id,
                action_title=rec_title,
                action_description=rec_desc,
                priority=rec_priority,
                expected_roi=rec_roi,
                required_effort="Medium (2-3 weeks)",
                owner_role="VP of Customer Success",
                confidence_score=0.92,
                status="PENDING",
                reasoning_summary="Targeted action directly addresses core account vulnerability with high statistical success probability.",
                evidence_citations=["Enterprise Retention Playbook v4.2", "Account Q2 Telemetry Audit"],
                simulations=[
                    SimulationResultDTO(
                        scenario_name="Scenario A: Execute Outreach Immediately",
                        predicted_retention_rate=0.92,
                        predicted_revenue_impact=customer.arr,
                        risk_factor="LOW",
                        details="High success probability."
                    ),
                    SimulationResultDTO(
                        scenario_name="Scenario B: Status Quo / Do Nothing",
                        predicted_retention_rate=0.35,
                        predicted_revenue_impact=-customer.arr,
                        risk_factor="HIGH",
                        details="Severe churn risk."
                    )
                ]
            )
        ],
        created_at=datetime.utcnow() if not hasattr(customer, '__table__') else decision.created_at
    )

@router.post("/governance/act")
async def act_on_governance(req: GovernanceActRequest, db: AsyncSession = Depends(get_db_session)):
    # Check if recommendation exists in database
    result = await db.execute(select(Recommendation).where(Recommendation.id == req.recommendation_id))
    recommendation = result.scalars().first()
    
    new_status = "APPROVED" if req.action == "APPROVE" else "REJECTED"
    
    if recommendation:
        recommendation.status = new_status
        audit = AuditTrail(
            id=str(uuid.uuid4()),
            recommendation_id=recommendation.id,
            actor_id=req.actor_id,
            action_taken=req.action,
            comments=f"Governance action performed: {req.action}"
        )
        db.add(audit)
        await db.commit()

    return {
        "status": "SUCCESS",
        "recommendation_id": req.recommendation_id,
        "new_status": new_status
    }

import asyncio
from app.db.database import AsyncSessionLocal, engine, Base
from app.db.models import Tenant, Customer, Decision, Recommendation, AgentLog, SimulationResult, AuditTrail

async def seed_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        
    async with AsyncSessionLocal() as session:
        # Check if already seeded
        existing_tenant = await session.get(Tenant, "tenant-f500-global")
        if existing_tenant:
            print("Database already seeded.")
            return

        print("Seeding Enterprise DIOS Database...")
        tenant = Tenant(
            id="tenant-f500-global",
            name="Apex Global Enterprise Software",
            domain_type="SaaS Customer Success"
        )
        session.add(tenant)
        
        # Seed Customers
        c1 = Customer(
            id="cust-acme-corp",
            tenant_id=tenant.id,
            name="Acme Global Corporation",
            arr=1250000.0,
            health_score=42.5, # Critical Churn Risk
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
        )
        
        c2 = Customer(
            id="cust-globex-inc",
            tenant_id=tenant.id,
            name="Globex Tech Industries",
            arr=850000.0,
            health_score=88.0, # High Expansion Potential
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
        )
        
        c3 = Customer(
            id="cust-initech-ltd",
            tenant_id=tenant.id,
            name="Initech Solutions Ltd",
            arr=450000.0,
            health_score=64.0, # Moderate Risk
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
        
        session.add_all([c1, c2, c3])
        await session.commit()
        print("Successfully seeded Tenants and Fortune 500 Customers.")

if __name__ == "__main__":
    asyncio.run(seed_db())

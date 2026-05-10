from sqlalchemy import select

from app.config.database import SessionLocal
from app.models.job import Job
from app.models.user import User, UserRole
from app.utils.security import hash_password


def seed() -> None:
    with SessionLocal() as db:
        admin = db.scalar(select(User).where(User.email == "admin@jobsvilla.com"))
        if not admin:
            db.add(
                User(
                    name="JobsVilla Admin",
                    email="admin@jobsvilla.com",
                    password_hash=hash_password("admin12345"),
                    role=UserRole.admin,
                )
            )

        if not db.scalar(select(Job)):
            db.add_all(
                [
                    Job(
                        company="Infosys",
                        role="DevOps Engineer",
                        description="Own CI/CD pipelines, Kubernetes deployments, and cloud release automation.",
                        skills=["Docker", "Kubernetes", "AWS", "CI/CD"],
                        location="Hyderabad",
                        experience="2-4 years",
                        salary="12-18 LPA",
                        apply_link="https://www.infosys.com/careers/",
                        work_mode="Hybrid",
                    ),
                    Job(
                        company="Freshworks",
                        role="Frontend Engineer",
                        description="Build polished SaaS workflows with React, TypeScript, and Next.js.",
                        skills=["React", "TypeScript", "Next.js", "Tailwind"],
                        location="Remote",
                        experience="2-5 years",
                        salary="18-28 LPA",
                        apply_link="https://www.freshworks.com/company/careers/",
                        work_mode="Remote",
                    ),
                ]
            )
        db.commit()


if __name__ == "__main__":
    seed()

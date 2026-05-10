from fastapi import APIRouter

router = APIRouter(tags=["health"])


@router.get("/")
def root() -> dict[str, str]:
    return {
        "message": "JobsVilla API is running.",
        "docs": "/docs",
        "frontend": "http://localhost:3000",
    }


@router.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}

import httpx

from app.config.settings import settings
from app.models.job import Job


def format_job_message(job: Job) -> str:
    skills = ", ".join(job.skills)
    return (
        f"Hiring: {job.role}\n\n"
        f"Company: {job.company}\n"
        f"Location: {job.location}\n"
        f"Experience: {job.experience}\n\n"
        f"Skills: {skills}\n\n"
        f"Apply Now: {job.apply_link}\n\n"
        "#JobsVilla #TechJobs"
    )


async def post_job_to_telegram(job: Job) -> bool:
    if not settings.telegram_bot_token or not settings.telegram_channel_id:
        return False

    url = f"https://api.telegram.org/bot{settings.telegram_bot_token}/sendMessage"
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.post(
            url,
            json={
                "chat_id": settings.telegram_channel_id,
                "text": format_job_message(job),
                "disable_web_page_preview": False,
            },
        )
    response.raise_for_status()
    return True

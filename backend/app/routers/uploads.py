import uuid
from pathlib import Path
from typing import List

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile

from ..auth import get_current_user
from ..models import User

router = APIRouter(prefix="/api/uploads", tags=["uploads"])
UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"
ALLOWED = {".jpg", ".jpeg", ".png", ".webp", ".gif"}


@router.post("/photos")
async def upload_photos(
    files: List[UploadFile] = File(...),
    user: User = Depends(get_current_user),
):
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    urls = []
    for file in files:
        suffix = Path(file.filename or "").suffix.lower()
        if suffix not in ALLOWED:
            raise HTTPException(status_code=400, detail="Upload a jpg, png, webp or gif")
        name = f"{user.id}-{uuid.uuid4().hex}{suffix}"
        target = UPLOAD_DIR / name
        target.write_bytes(await file.read())
        urls.append(f"/uploads/{name}")
    return {"urls": urls}

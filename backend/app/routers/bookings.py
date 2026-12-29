from datetime import date
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session, joinedload

from ..auth import get_current_user, require_admin
from ..database import get_db
from ..models import Booking, Provider, Slot, User
from ..serialize import booking_public

router = APIRouter(prefix="/api", tags=["bookings"])


class BookingBody(BaseModel):
    provider_id: int
    slot_id: Optional[int] = None
    child_name: str
    child_age_months: int
    start_date: Optional[date] = None


class StatusBody(BaseModel):
    status: str


def _load_booking(db: Session, booking_id: int):
    return (
        db.query(Booking)
        .options(joinedload(Booking.provider), joinedload(Booking.slot), joinedload(Booking.parent))
        .filter(Booking.id == booking_id)
        .first()
    )


@router.post("/bookings")
def create_booking(body: BookingBody, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    provider = db.get(Provider, body.provider_id)
    if provider is None or provider.status != "active":
        raise HTTPException(status_code=400, detail="This space is not open for booking")
    slot = None
    amount = 0
    if body.slot_id is not None:
        slot = db.get(Slot, body.slot_id)
        if slot is None or slot.provider_id != provider.id or not slot.is_active:
            raise HTTPException(status_code=400, detail="That slot is not available")
        amount = slot.price
    if len(body.child_name.strip()) < 2:
        raise HTTPException(status_code=400, detail="Child name is required")
    booking = Booking(
        parent_id=user.id,
        provider_id=provider.id,
        slot_id=slot.id if slot else None,
        child_name=body.child_name.strip(),
        child_age_months=body.child_age_months,
        start_date=body.start_date,
        amount=amount,
        status="pending",
    )
    db.add(booking)
    db.commit()
    return booking_public(_load_booking(db, booking.id))


@router.get("/bookings/mine")
def my_bookings(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    rows = (
        db.query(Booking)
        .options(joinedload(Booking.provider), joinedload(Booking.slot), joinedload(Booking.parent))
        .filter(Booking.parent_id == user.id)
        .order_by(Booking.created_at.desc())
        .all()
    )
    return [booking_public(b) for b in rows]


@router.patch("/bookings/{booking_id}/cancel")
def cancel_booking(booking_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    booking = db.get(Booking, booking_id)
    if booking is None or booking.parent_id != user.id:
        raise HTTPException(status_code=404, detail="Booking not found")
    if booking.status != "pending":
        raise HTTPException(status_code=400, detail="Only pending bookings can be cancelled")
    booking.status = "cancelled"
    db.commit()
    return {"ok": True}


@router.get("/admin/bookings")
def admin_bookings(user: User = Depends(require_admin), db: Session = Depends(get_db)):
    rows = (
        db.query(Booking)
        .options(joinedload(Booking.provider), joinedload(Booking.slot), joinedload(Booking.parent))
        .order_by(Booking.created_at.desc())
        .all()
    )
    return [booking_public(b) for b in rows]


@router.patch("/admin/bookings/{booking_id}/status")
def admin_booking_status(
    booking_id: int,
    body: StatusBody,
    user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    if body.status not in ("pending", "confirmed", "cancelled", "completed"):
        raise HTTPException(status_code=400, detail="Unknown status")
    booking = db.get(Booking, booking_id)
    if booking is None:
        raise HTTPException(status_code=404, detail="Booking not found")
    booking.status = body.status
    db.commit()
    return {"ok": True}

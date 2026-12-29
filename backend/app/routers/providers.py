from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session, joinedload, selectinload

from ..auth import get_current_user, require_admin
from ..database import get_db
from ..models import Provider, Slot, User
from ..serialize import provider_public, slot_public

router = APIRouter(tags=["providers"])


class ProviderBody(BaseModel):
    name: str
    type: str
    description: str
    address: str
    city: str
    age_min_months: int
    age_max_years: int
    capacity: int
    amenities: list = []
    photos: list = []


class ProviderUpdate(BaseModel):
    name: str
    description: str
    address: str
    city: str
    age_min_months: int
    age_max_years: int
    capacity: int
    amenities: list = []


class SlotBody(BaseModel):
    name: str
    slot_type: str
    price: int
    start_time: str
    end_time: str
    total_seats: int


class StatusBody(BaseModel):
    status: str


def _owner_provider(db: Session, user: User) -> Provider:
    provider = db.query(Provider).filter(Provider.owner_id == user.id).first()
    if provider is None:
        raise HTTPException(status_code=404, detail="No listing yet")
    return provider


@router.get("/api/providers")
def list_providers(
    city: Optional[str] = None,
    type: Optional[str] = None,
    q: Optional[str] = None,
    age_months: Optional[int] = None,
    limit: Optional[int] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Provider).options(selectinload(Provider.slots)).filter(Provider.status == "active")
    if city:
        query = query.filter(Provider.city == city)
    if type:
        query = query.filter(Provider.type == type)
    if q:
        query = query.filter(Provider.name.ilike(f"%{q}%"))
    if age_months is not None:
        query = query.filter(
            Provider.age_min_months <= age_months,
            Provider.age_max_years * 12 >= age_months,
        )
    query = query.order_by(Provider.created_at.desc())
    if limit:
        query = query.limit(limit)
    return [provider_public(p) for p in query.all()]


@router.get("/api/me/provider")
def my_provider(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return provider_public(_owner_provider(db, user))


@router.post("/api/providers")
def create_provider(
    body: ProviderBody,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if user.role != "provider":
        raise HTTPException(status_code=403, detail="Only provider accounts can list a space")
    if body.type not in ("daycare", "playschool", "arena"):
        raise HTTPException(status_code=400, detail="Unknown space type")
    existing = db.query(Provider).filter(Provider.owner_id == user.id).first()
    if existing:
        raise HTTPException(status_code=400, detail="You already have a listing")
    provider = Provider(
        owner_id=user.id,
        name=body.name.strip(),
        type=body.type,
        description=body.description.strip(),
        address=body.address.strip(),
        city=body.city,
        age_min_months=body.age_min_months,
        age_max_years=body.age_max_years,
        capacity=body.capacity,
        amenities=body.amenities,
        photos=body.photos,
        status="pending",
    )
    db.add(provider)
    db.commit()
    db.refresh(provider)
    return provider_public(provider)


@router.patch("/api/providers/{provider_id}")
def update_provider(
    provider_id: int,
    body: ProviderUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    provider = db.get(Provider, provider_id)
    if provider is None:
        raise HTTPException(status_code=404, detail="Provider not found")
    if provider.owner_id != user.id and user.role != "admin":
        raise HTTPException(status_code=403, detail="You cannot edit this listing")
    for field in ("name", "description", "address", "city", "age_min_months", "age_max_years", "capacity", "amenities"):
        setattr(provider, field, getattr(body, field))
    db.commit()
    db.refresh(provider)
    return provider_public(provider)


@router.get("/api/providers/{provider_id}")
def get_provider(provider_id: int, db: Session = Depends(get_db)):
    provider = (
        db.query(Provider)
        .options(joinedload(Provider.slots))
        .filter(Provider.id == provider_id)
        .first()
    )
    if provider is None:
        raise HTTPException(status_code=404, detail="Provider not found")
    return provider_public(provider)


@router.get("/api/providers/{provider_id}/slots")
def list_slots(provider_id: int, db: Session = Depends(get_db)):
    provider = db.get(Provider, provider_id)
    if provider is None:
        raise HTTPException(status_code=404, detail="Provider not found")
    query = (
        db.query(Slot)
        .filter(Slot.provider_id == provider_id, Slot.is_active.is_(True))
        .order_by(Slot.created_at.asc())
    )
    return [slot_public(s) for s in query.all()]


@router.get("/api/me/slots")
def my_slots(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    provider = _owner_provider(db, user)
    slots = db.query(Slot).filter(Slot.provider_id == provider.id).order_by(Slot.created_at.asc()).all()
    return [slot_public(s) for s in slots]


@router.post("/api/providers/{provider_id}/slots")
def add_slot(
    provider_id: int,
    body: SlotBody,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    provider = db.get(Provider, provider_id)
    if provider is None or provider.owner_id != user.id:
        raise HTTPException(status_code=403, detail="You cannot add slots to this listing")
    if body.slot_type not in ("monthly", "session"):
        raise HTTPException(status_code=400, detail="Slot type must be monthly or session")
    slot = Slot(
        provider_id=provider.id,
        name=body.name.strip(),
        slot_type=body.slot_type,
        price=body.price,
        start_time=body.start_time,
        end_time=body.end_time,
        total_seats=body.total_seats,
        booked_seats=0,
        is_active=True,
    )
    db.add(slot)
    db.commit()
    db.refresh(slot)
    return slot_public(slot)


@router.patch("/api/slots/{slot_id}")
def toggle_slot(slot_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    slot = db.get(Slot, slot_id)
    if slot is None:
        raise HTTPException(status_code=404, detail="Slot not found")
    provider = db.get(Provider, slot.provider_id)
    if provider.owner_id != user.id:
        raise HTTPException(status_code=403, detail="You cannot change this slot")
    slot.is_active = not slot.is_active
    db.commit()
    db.refresh(slot)
    return slot_public(slot)


@router.delete("/api/slots/{slot_id}")
def delete_slot(slot_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    slot = db.get(Slot, slot_id)
    if slot is None:
        raise HTTPException(status_code=404, detail="Slot not found")
    provider = db.get(Provider, slot.provider_id)
    if provider.owner_id != user.id:
        raise HTTPException(status_code=403, detail="You cannot delete this slot")
    db.delete(slot)
    db.commit()
    return {"ok": True}


@router.get("/api/admin/providers")
def admin_providers(user: User = Depends(require_admin), db: Session = Depends(get_db)):
    rows = (
        db.query(Provider)
        .options(joinedload(Provider.owner))
        .order_by(Provider.created_at.desc())
        .all()
    )
    return [provider_public(p, include_owner=True) for p in rows]


@router.patch("/api/admin/providers/{provider_id}/status")
def admin_provider_status(
    provider_id: int,
    body: StatusBody,
    user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    if body.status not in ("pending", "active", "suspended"):
        raise HTTPException(status_code=400, detail="Unknown status")
    provider = db.get(Provider, provider_id)
    if provider is None:
        raise HTTPException(status_code=404, detail="Provider not found")
    provider.status = body.status
    db.commit()
    return {"ok": True}

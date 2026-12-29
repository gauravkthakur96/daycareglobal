from datetime import date, timedelta

from sqlalchemy.orm import Session

from .auth import hash_password
from .models import Booking, Provider, Slot, User

DEMO_ACCOUNTS = [
    ("admin@daycareglobal.com", "admin123", "Daycare Admin", "admin"),
    ("provider@daycareglobal.com", "provider123", "Anita Rao", "provider"),
    ("parent@daycareglobal.com", "parent123", "Priya Sharma", "parent"),
]


def seed_if_empty(db: Session):
    if db.query(User).first():
        return

    users = {}
    for email, password, name, role in DEMO_ACCOUNTS:
        user = User(
            email=email,
            password_hash=hash_password(password),
            full_name=name,
            role=role,
            phone="9800000000" if role != "admin" else None,
        )
        db.add(user)
        db.flush()
        users[role] = user

    listings = [
        {
            "name": "Little Stars Daycare",
            "type": "daycare",
            "description": "Full-day care with meals, naps and a small learning circle. CCTV in common areas.",
            "address": "12 Indiranagar, Bengaluru 560038",
            "city": "Bengaluru",
            "age_min_months": 6,
            "age_max_years": 6,
            "capacity": 30,
            "amenities": ["Meals", "CCTV", "Nap room", "Outdoor play"],
            "rating": 4.9,
            "review_count": 18,
            "slots": [
                ("Full day", "monthly", 8000, "08:00", "18:00", 20),
                ("Morning", "monthly", 5000, "08:00", "13:00", 12),
            ],
        },
        {
            "name": "Rainbow Montessori",
            "type": "playschool",
            "description": "Activity-based early learning for ages 2 to 6. Small batches and a fixed daily routine.",
            "address": "44 Koramangala, Bengaluru 560034",
            "city": "Bengaluru",
            "age_min_months": 24,
            "age_max_years": 6,
            "capacity": 40,
            "amenities": ["Curriculum", "Parent updates", "Indoor play"],
            "rating": 4.8,
            "review_count": 11,
            "slots": [
                ("School day", "monthly", 7000, "09:00", "13:00", 24),
            ],
        },
        {
            "name": "PlayZone Arena",
            "type": "arena",
            "description": "Indoor play sessions and weekend birthday slots. Drop in or book a private hour.",
            "address": "8 HSR Layout, Bengaluru 560102",
            "city": "Bengaluru",
            "age_min_months": 12,
            "age_max_years": 10,
            "capacity": 50,
            "amenities": ["Soft play", "Birthday room", "Cafe"],
            "rating": 4.7,
            "review_count": 27,
            "slots": [
                ("Weekend session", "session", 500, "10:00", "12:00", 30),
                ("Birthday hour", "session", 2500, "16:00", "18:00", 1),
            ],
        },
    ]

    first_slot = None
    first_provider = None
    for index, item in enumerate(listings):
        slot_rows = item.pop("slots")
        owner = users["provider"]
        if index > 0:
            owner = User(
                email=f"listing{index}@daycareglobal.com",
                password_hash=hash_password("provider123"),
                full_name=item["name"],
                role="provider",
            )
            db.add(owner)
            db.flush()
        provider = Provider(owner_id=owner.id, status="active", photos=[], **item)
        db.add(provider)
        db.flush()
        if first_provider is None:
            first_provider = provider
        for name, slot_type, price, start, end, seats in slot_rows:
            slot = Slot(
                provider_id=provider.id,
                name=name,
                slot_type=slot_type,
                price=price,
                start_time=start,
                end_time=end,
                total_seats=seats,
                booked_seats=0,
                is_active=True,
            )
            db.add(slot)
            db.flush()
            if first_slot is None:
                first_slot = slot

    db.add(Booking(
        parent_id=users["parent"].id,
        provider_id=first_provider.id,
        slot_id=first_slot.id,
        child_name="Aarav Sharma",
        child_age_months=30,
        start_date=date.today() + timedelta(days=7),
        amount=first_slot.price,
        status="pending",
    ))
    db.commit()

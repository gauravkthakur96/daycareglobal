def user_public(user):
    if user is None:
        return None
    return {
        "id": user.id,
        "email": user.email,
        "full_name": user.full_name,
        "phone": user.phone,
        "role": user.role,
    }


def profile_public(user):
    if user is None:
        return None
    return {"full_name": user.full_name, "phone": user.phone}


def slot_public(slot):
    if slot is None:
        return None
    return {
        "id": slot.id,
        "provider_id": slot.provider_id,
        "name": slot.name,
        "slot_type": slot.slot_type,
        "price": slot.price,
        "start_time": slot.start_time,
        "end_time": slot.end_time,
        "total_seats": slot.total_seats,
        "booked_seats": slot.booked_seats,
        "is_active": slot.is_active,
        "created_at": slot.created_at.isoformat() if slot.created_at else None,
    }


def provider_public(provider, include_owner=False):
    data = {
        "id": provider.id,
        "owner_id": provider.owner_id,
        "name": provider.name,
        "type": provider.type,
        "description": provider.description,
        "address": provider.address,
        "city": provider.city,
        "age_min_months": provider.age_min_months,
        "age_max_years": provider.age_max_years,
        "capacity": provider.capacity,
        "amenities": provider.amenities or [],
        "photos": provider.photos or [],
        "status": provider.status,
        "rating": provider.rating or 0,
        "review_count": provider.review_count or 0,
        "created_at": provider.created_at.isoformat() if provider.created_at else None,
        "min_price": min((slot.price for slot in provider.slots if slot.is_active), default=None),
    }
    if include_owner:
        data["profiles"] = profile_public(provider.owner)
    return data


def booking_public(booking):
    return {
        "id": booking.id,
        "parent_id": booking.parent_id,
        "provider_id": booking.provider_id,
        "slot_id": booking.slot_id,
        "child_name": booking.child_name,
        "child_age_months": booking.child_age_months,
        "start_date": booking.start_date.isoformat() if booking.start_date else None,
        "amount": booking.amount,
        "status": booking.status,
        "created_at": booking.created_at.isoformat() if booking.created_at else None,
        "providers": {
            "id": booking.provider.id,
            "name": booking.provider.name,
            "type": booking.provider.type,
            "city": booking.provider.city,
            "address": booking.provider.address,
            "photos": booking.provider.photos or [],
        } if booking.provider else None,
        "slots": slot_public(booking.slot),
        "profiles": profile_public(booking.parent),
    }

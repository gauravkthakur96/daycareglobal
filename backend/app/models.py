from datetime import datetime

from sqlalchemy import Boolean, Column, Date, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship
from sqlalchemy.types import JSON

from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    phone = Column(String, nullable=True)
    role = Column(String, nullable=False, default="parent")
    created_at = Column(DateTime, default=datetime.utcnow)

    providers = relationship("Provider", back_populates="owner")
    bookings = relationship("Booking", back_populates="parent", foreign_keys="Booking.parent_id")


class Provider(Base):
    __tablename__ = "providers"

    id = Column(Integer, primary_key=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    type = Column(String, nullable=False)
    description = Column(Text, nullable=False, default="")
    address = Column(String, nullable=False, default="")
    city = Column(String, nullable=False)
    age_min_months = Column(Integer, nullable=False, default=0)
    age_max_years = Column(Integer, nullable=False, default=0)
    capacity = Column(Integer, nullable=False, default=0)
    amenities = Column(JSON, nullable=False, default=list)
    photos = Column(JSON, nullable=False, default=list)
    status = Column(String, nullable=False, default="pending")
    rating = Column(Float, nullable=False, default=0)
    review_count = Column(Integer, nullable=False, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="providers")
    slots = relationship("Slot", back_populates="provider", cascade="all, delete-orphan")
    bookings = relationship("Booking", back_populates="provider")


class Slot(Base):
    __tablename__ = "slots"

    id = Column(Integer, primary_key=True)
    provider_id = Column(Integer, ForeignKey("providers.id"), nullable=False)
    name = Column(String, nullable=False)
    slot_type = Column(String, nullable=False)
    price = Column(Integer, nullable=False)
    start_time = Column(String, nullable=False)
    end_time = Column(String, nullable=False)
    total_seats = Column(Integer, nullable=False, default=0)
    booked_seats = Column(Integer, nullable=False, default=0)
    is_active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    provider = relationship("Provider", back_populates="slots")


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True)
    parent_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    provider_id = Column(Integer, ForeignKey("providers.id"), nullable=False)
    slot_id = Column(Integer, ForeignKey("slots.id"), nullable=True)
    child_name = Column(String, nullable=False)
    child_age_months = Column(Integer, nullable=False)
    start_date = Column(Date, nullable=True)
    amount = Column(Integer, nullable=False, default=0)
    status = Column(String, nullable=False, default="pending")
    created_at = Column(DateTime, default=datetime.utcnow)

    parent = relationship("User", foreign_keys=[parent_id], back_populates="bookings")
    provider = relationship("Provider", back_populates="bookings")
    slot = relationship("Slot")

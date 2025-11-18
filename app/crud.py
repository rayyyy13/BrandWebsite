# app/crud.py
from sqlalchemy.orm import Session
from . import models
from passlib.context import CryptContext
from typing import Optional

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Users
def get_user_by_username(db: Session, username: str) -> Optional[models.User]:
    return db.query(models.User).filter(models.User.username == username).first()

def create_user(db: Session, username: str, password: str, role: str = "admin") -> models.User:
    hashed = pwd_context.hash(password)
    user = models.User(username=username, password_hash=hashed, role=role)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def verify_password(plain_password, hashed):
    return pwd_context.verify(plain_password, hashed)

# Brands
def get_or_create_brand(db: Session, name: str, description: str = None) -> models.Brand:
    brand = db.query(models.Brand).filter(models.Brand.name == name).first()
    if brand:
        return brand
    brand = models.Brand(name=name, description=description)
    db.add(brand)
    db.commit()
    db.refresh(brand)
    return brand

def list_brands(db: Session):
    return db.query(models.Brand).all()

# Captures
def create_capture(db: Session, brand_name: str, confidence: float, image_path: str, metadata: dict):
    # find/create brand
    brand = db.query(models.Brand).filter(models.Brand.name == brand_name).first()
    if not brand:
        brand = models.Brand(name=brand_name)
        db.add(brand)
        db.commit()
        db.refresh(brand)
    capture = models.Capture(
        brand_id=brand.id,
        brand_name=brand_name,
        confidence=confidence,
        image_path=image_path,
        metadata=metadata
    )
    db.add(capture)
    db.commit()
    db.refresh(capture)
    return capture

def list_captures(db: Session, limit: int = 100):
    return db.query(models.Capture).order_by(models.Capture.timestamp.desc()).limit(limit).all()

def get_capture(db: Session, capture_id: int):
    return db.query(models.Capture).filter(models.Capture.id == capture_id).first()

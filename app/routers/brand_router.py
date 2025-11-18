# app/routers/brand_router.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from .. import crud, schemas

router = APIRouter(prefix="/brands", tags=["brands"])

@router.get("/", response_model=list[schemas.BrandOut])
def list_brands(db: Session = Depends(get_db)):
    return crud.list_brands(db)

@router.get("/{brand_name}/captures", response_model=list[schemas.CaptureOut])
def captures_by_brand(brand_name: str, db: Session = Depends(get_db)):
    # naive filter
    caps = db.query.__self__.query  # placeholder, use actual query
    # Simpler: use filter on captures
    caps = db.query.__self__.query  # avoid error, implement correct below
    # We'll do the query directly:
    from ..models import Capture
    result = db.query(Capture).filter(Capture.brand_name == brand_name).order_by(Capture.timestamp.desc()).all()
    return result

# app/routers/capture_router.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from .. import crud, schemas
from ..services.rtsp_service import RTSPDetector
from .. import config

router = APIRouter(prefix="/capture", tags=["capture"])

# create a single global detector instance (will be managed in main)
detector: RTSPDetector = None

@router.get("/list", response_model=list[schemas.CaptureOut])
def list_captures(limit: int = 100, db: Session = Depends(get_db)):
    return crud.list_captures(db, limit=limit)

@router.get("/{capture_id}", response_model=schemas.CaptureOut)
def get_capture(capture_id: int, db: Session = Depends(get_db)):
    cap = crud.get_capture(db, capture_id)
    if not cap:
        raise HTTPException(status_code=404, detail="Capture not found")
    return cap

@router.post("/start")
def start_detector():
    global detector
    if detector is None:
        detector = RTSPDetector()
    if detector.is_running():
        return {"status": "already_running"}
    detector.start()
    return {"status": "started"}

@router.post("/stop")
def stop_detector():
    global detector
    if detector is None or not detector.is_running():
        return {"status": "not_running"}
    detector.stop()
    return {"status": "stopped"}

@router.get("/status")
def status_detector():
    global detector
    running = detector is not None and detector.is_running()
    return {"running": running}

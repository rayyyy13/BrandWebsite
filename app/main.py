# app/main.py
import uvicorn
from fastapi import FastAPI
from .database import engine, Base
from .routers import auth_router, capture_router, brand_router
from .services.rtsp_service import RTSPDetector
from . import config
import os

app = FastAPI(title="Car Logo Detection Backend")

# create DB tables if not exist
Base.metadata.create_all(bind=engine)

app.include_router(auth_router.router)
app.include_router(capture_router.router)
app.include_router(brand_router.router)

# create capture dir
os.makedirs(config.CAPTURE_DIR, exist_ok=True)

# Global detector for lifecycle
global_detector = None

@app.on_event("startup")
def startup_event():
    global global_detector
    # Optionally start detector automatically at startup
    # Comment out if want manual start via API
    # global_detector = RTSPDetector()
    # global_detector.start()
    print("App startup complete.")

@app.on_event("shutdown")
def shutdown_event():
    global global_detector
    if global_detector:
        global_detector.stop()
    print("App shutdown complete.")

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)

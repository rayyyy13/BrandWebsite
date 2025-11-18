# app/services/rtsp_service.py
import threading
import time
import cv2
import requests
import os
import io
from PIL import Image
import datetime
from . import config, crud
from sqlalchemy.orm import Session
from .database import SessionLocal

class RTSPDetector:
    def __init__(self, rtsp_url=None, capture_dir=None, threshold=None, roboflow_model=None, roboflow_key=None):
        self.rtsp_url = rtsp_url or config.RTSP_URL
        self.capture_dir = capture_dir or config.CAPTURE_DIR
        self.threshold = threshold or config.CONFIDENCE_THRESHOLD
        self.roboflow_model = roboflow_model or config.ROBOFLOW_MODEL_NAME
        self.roboflow_key = roboflow_key or config.ROBOFLOW_API_KEY

        self._stop_event = threading.Event()
        self._thread = None
        os.makedirs(self.capture_dir, exist_ok=True)

    def start(self):
        if self._thread and self._thread.is_alive():
            return
        self._stop_event.clear()
        self._thread = threading.Thread(target=self._run, daemon=True)
        self._thread.start()

    def stop(self):
        self._stop_event.set()
        if self._thread:
            self._thread.join(timeout=5)

    def is_running(self):
        return self._thread is not None and self._thread.is_alive()

    def _run(self):
        # OpenCV capture
        cap = cv2.VideoCapture(self.rtsp_url)
        if not cap.isOpened():
            print("RTSP stream cannot be opened.")
            return

        while not self._stop_event.is_set():
            ret, frame = cap.read()
            if not ret:
                time.sleep(0.5)
                continue

            # Optionally reduce frame rate - process every Nth frame
            # Convert frame to JPEG bytes
            success, encoded = cv2.imencode('.jpg', frame)
            if not success:
                continue
            img_bytes = encoded.tobytes()

            # Call Roboflow detect endpoint
            try:
                url = f"https://detect.roboflow.com/{self.roboflow_model}"
                params = {"api_key": self.roboflow_key}
                files = {"file": ("image.jpg", img_bytes, "image/jpeg")}
                resp = requests.post(url, params=params, files=files, timeout=10)
                if resp.status_code != 200:
                    # optionally log
                    time.sleep(0.1)
                    continue
                data = resp.json()
                preds = data.get("predictions", [])
                # iterate predictions
                for p in preds:
                    conf = p.get("confidence", 0.0)
                    cls = p.get("class", "")
                    if conf >= self.threshold:
                        # Save image file
                        ts = datetime.datetime.utcnow().strftime("%Y%m%d_%H%M%S_%f")
                        fname = f"{cls}_{int(conf*100)}_{ts}.jpg"
                        fpath = os.path.join(self.capture_dir, fname)
                        # Save with PIL to ensure correctness
                        img = Image.open(io.BytesIO(img_bytes))
                        img.save(fpath, format="JPEG", quality=85)

                        # Save to DB
                        db: Session = SessionLocal()
                        try:
                            metadata = {
                                "bbox": p.get("bbox"),
                                "raw": p
                            }
                            crud.create_capture(db, brand_name=cls, confidence=conf, image_path=fpath, metadata=metadata)
                        finally:
                            db.close()
                # small sleep to avoid too tight loop
                time.sleep(0.1)
            except Exception as e:
                print("Error during infer or save:", e)
                time.sleep(0.5)

        cap.release()

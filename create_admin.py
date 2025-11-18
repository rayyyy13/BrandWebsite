# create_admin.py
import os
from app.database import SessionLocal
from app import crud, models
from app.database import Base, engine

Base.metadata.create_all(bind=engine)

db = SessionLocal()
username = "admin"
password = "admin"  # ganti
existing = crud.get_user_by_username(db, username)
if existing:
    print("User already exists")
else:
    user = crud.create_user(db, username=username, password=password, role="admin")
    print("Admin user created:", user.username)
db.close()

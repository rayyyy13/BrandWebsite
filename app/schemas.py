# app/schemas.py
from pydantic import BaseModel
from typing import Optional, Any
from datetime import datetime

class Token(BaseModel):
    access_token: str
    token_type: str

class UserCreate(BaseModel):
    username: str
    password: str

class UserOut(BaseModel):
    id: int
    username: str
    role: str
    created_at: datetime
    class Config:
        orm_mode = True

class BrandOut(BaseModel):
    id: int
    name: str
    description: Optional[str]
    logo_image: Optional[str]
    class Config:
        orm_mode = True

class CaptureOut(BaseModel):
    id: int
    brand_name: str
    confidence: float
    image_path: str
    timestamp: datetime
    metadata: Optional[Any]
    class Config:
        orm_mode = True
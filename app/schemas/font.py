from pydantic import BaseModel
from typing import Optional

class FontResponse(BaseModel):
    filename: str
    name: str

class GenerateRequest(BaseModel):
    text: str
    font_name: str
    size: Optional[int] = 100
    color: Optional[str] = "#FFFFFF" # Hex color
    background_color: Optional[str] = "#000000" # Hex color
    padding: Optional[int] = 20
    output_format: Optional[str] = "PNG"

class GenerateResponse(BaseModel):
    image_base64: str
    format: str
    width: int
    height: int

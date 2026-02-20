import os
from PIL import Image, ImageDraw, ImageFont
from io import BytesIO
import base64
from app.core.config import settings
from typing import List

class FontService:
    @staticmethod
    def list_fonts() -> List[str]:
        if not os.path.exists(settings.FONTS_DIR):
            return []
        
        fonts = []
        for f in os.listdir(settings.FONTS_DIR):
            if f.lower().endswith(('.ttf', '.otf')):
                fonts.append(f)
        return fonts

    @staticmethod
    def get_font_path(font_name: str) -> str:
        return os.path.join(settings.FONTS_DIR, font_name)

class ImageGeneratorService:
    @staticmethod
    def generate_image(
        text: str,
        font_name: str,
        size: int = 100,
        color: str = "#FFFFFF",
        bg_color: str = "#000000",
        padding: int = 20,
        fmt: str = "PNG"
    ) -> tuple[bytes, int, int]:
        
        font_path = FontService.get_font_path(font_name)
        
        if not os.path.exists(font_path):
             # Fallback to default if not found, or raise error. 
             # For now, let's try to load default.
             try:
                font = ImageFont.truetype("arial.ttf", size)
             except:
                font = ImageFont.load_default()
        else:
            try:
                font = ImageFont.truetype(font_path, size)
            except Exception as e:
                print(f"Error loading font {font_name}: {e}")
                font = ImageFont.load_default()

        # Calculate text size
        # ImageDraw.textbbox is the modern way to get text size
        dummy_img = Image.new("RGB", (1, 1))
        draw = ImageDraw.Draw(dummy_img)
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]

        # Add padding
        width = text_width + (padding * 2)
        height = text_height + (padding * 2)

        # Create image
        if bg_color.lower() == "transparent":
            img = Image.new("RGBA", (width, height), (0, 0, 0, 0))
        else:
            img = Image.new("RGB", (width, height), color=bg_color)
        
        draw = ImageDraw.Draw(img)

        # Draw text centered
        x = (width - text_width) / 2 - bbox[0]
        y = (height - text_height) / 2 - bbox[1]
        
        draw.text((x, y), text, font=font, fill=color)

        # Convert to bytes
        img_byte_arr = BytesIO()
        img.save(img_byte_arr, format=fmt)
        return img_byte_arr.getvalue(), width, height

    @staticmethod
    def generate_base64(
        text: str,
        font_name: str,
        size: int = 100,
        color: str = "#FFFFFF",
        bg_color: str = "#000000",
        padding: int = 20,
        fmt: str = "PNG"
    ) -> str:
        img_bytes, _, _ = ImageGeneratorService.generate_image(
            text, font_name, size, color, bg_color, padding, fmt
        )
        return base64.b64encode(img_bytes).decode('utf-8')

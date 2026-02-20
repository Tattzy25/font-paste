from fastapi import APIRouter, HTTPException, Response
from fastapi.responses import StreamingResponse
from io import BytesIO
from app.schemas.font import FontResponse, GenerateRequest, GenerateResponse
from app.services.generator import FontService, ImageGeneratorService
from typing import List

router = APIRouter()

@router.get("/fonts", response_model=List[str])
async def get_fonts():
    """
    List all available fonts on the server.
    """
    return FontService.list_fonts()

@router.post("/generate", response_model=GenerateResponse)
async def generate_preview(request: GenerateRequest):
    """
    Generate a base64 encoded preview of the text in the selected font.
    """
    try:
        b64_img = ImageGeneratorService.generate_base64(
            text=request.text,
            font_name=request.font_name,
            size=request.size,
            color=request.color,
            bg_color=request.background_color,
            padding=request.padding,
            fmt=request.output_format
        )
        
        # We need to get dimensions too, let's peek at the service again or just re-calculate
        # Ideally the service returns everything. The service generates base64 but valid response needs width/height.
        # Let's adjust usage to call generate_image to get dims, then encode.
        
        img_bytes, width, height = ImageGeneratorService.generate_image(
            text=request.text,
            font_name=request.font_name,
            size=request.size,
            color=request.color,
            bg_color=request.background_color,
            padding=request.padding,
            fmt=request.output_format
        )
        
        import base64
        b64_str = base64.b64encode(img_bytes).decode('utf-8')
        
        return GenerateResponse(
            image_base64=b64_str,
            format=request.output_format,
            width=width,
            height=height
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/render")
async def render_download(request: GenerateRequest):
    """
    Generate the image and return it as a downloadable binary stream.
    """
    try:
        img_bytes, width, height = ImageGeneratorService.generate_image(
            text=request.text,
            font_name=request.font_name,
            size=request.size,
            color=request.color,
            bg_color=request.background_color,
            padding=request.padding,
            fmt=request.output_format
        )
        
        return StreamingResponse(
            BytesIO(img_bytes), 
            media_type=f"image/{request.output_format.lower()}",
            headers={"Content-Disposition": f"attachment; filename=tattoo_{request.font_name}.{request.output_format.lower()}"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

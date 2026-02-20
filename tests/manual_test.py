import sys
import os

# Add project root to path
sys.path.append(os.getcwd())

from app.services.generator import ImageGeneratorService, FontService

def test_generation():
    print("Testing Font Service...")
    fonts = FontService.list_fonts()
    print(f"Found fonts: {fonts}")
    
    if not fonts:
        print("WARNING: No fonts found. Please run download_fonts.py first.")
        # We can still test with default font if logic handles it, 
        # but let's try to use 'arial' or just a dummy name to trigger fallback
        test_font = "default_fallback"
    else:
        test_font = fonts[0]
        print(f"Using font: {test_font}")

    print("\nTesting Image Generation...")
    text = "Ink Master"
    
    try:
        # Test basic generation
        img_bytes, width, height = ImageGeneratorService.generate_image(
            text=text,
            font_name=test_font,
            size=80,
            color="#FF00FF", # Magenta
            bg_color="#000000", # Black
            padding=20,
            fmt="PNG"
        )
        
        output_file = "test_output.png"
        with open(output_file, "wb") as f:
            f.write(img_bytes)
            
        print(f"Success! Generated {output_file} ({width}x{height})")
        print("Please check the directory for the generated image.")
        
    except Exception as e:
        print(f"FAILED: Generation error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_generation()

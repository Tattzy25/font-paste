import os
import requests
from app.core.config import settings

# Curated list of 30+ Google Fonts fitting Tattoo/Graffiti/Calligraphy styles
FONTS = [
    # Blackletter / Gothic
    {"name": "UnifrakturMaguntia-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/unifrakturmaguntia/UnifrakturMaguntia-Regular.ttf"},
    {"name": "PirataOne-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/pirataone/PirataOne-Regular.ttf"},
    {"name": "NewRocker-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/newrocker/NewRocker-Regular.ttf"},
    {"name": "GermaniaOne-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/germaniaone/GermaniaOne-Regular.ttf"},
    {"name": "MetalMania-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/metalmania/MetalMania-Regular.ttf"},
    {"name": "Texturina-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/texturina/Texturina[opsz,wght].ttf"}, # Variable font might need reliable static fallback if PIL issues occur, but usually ok. This link is var. Let's use a static one if possible or just try.
    {"name": "Rye-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/rye/Rye-Regular.ttf"},
    {"name": "Sancreek-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/sancreek/Sancreek-Regular.ttf"},

    # Horror / Scary / Graffiti
    {"name": "Nosifer-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/nosifer/Nosifer-Regular.ttf"},
    {"name": "Creepster-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/creepster/Creepster-Regular.ttf"},
    {"name": "Butcherman-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/butcherman/Butcherman-Regular.ttf"},
    {"name": "Eater-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/eater/Eater-Regular.ttf"},
    {"name": "Frijole-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/frijole/Frijole-Regular.ttf"},
    {"name": "RubikGlitch-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/rubikglitch/RubikGlitch-Regular.ttf"},
    {"name": "RubikWetPaint-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/rubikwetpaint/RubikWetPaint-Regular.ttf"},
    
    # Handwriting / Script / Cursive
    {"name": "Pacifico-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/pacifico/Pacifico-Regular.ttf"},
    {"name": "DancingScript-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/dancingscript/DancingScript[wght].ttf"},
    {"name": "GreatVibes-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/greatvibes/GreatVibes-Regular.ttf"},
    {"name": "Satisfy-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/satisfy/Satisfy-Regular.ttf"},
    {"name": "Cookie-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/cookie/Cookie-Regular.ttf"},
    {"name": "Sacramento-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/sacramento/Sacramento-Regular.ttf"},
    {"name": "Parisienne-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/parisienne/Parisienne-Regular.ttf"},
    {"name": "Allura-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/allura/Allura-Regular.ttf"},
    {"name": "Tangerine-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/tangerine/Tangerine-Regular.ttf"},
    
    # Old School / Traditional Tattoo Vibe
    {"name": "GravitasOne-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/gravitasone/GravitasOne-Regular.ttf"},
    {"name": "VastShadow-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/vastshadow/VastShadow-Regular.ttf"},
    {"name": "Graduate-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/graduate/Graduate-Regular.ttf"},
    {"name": "Bangers-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/bangers/Bangers-Regular.ttf"},
    {"name": "PermanentMarker-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/permanentmarker/PermanentMarker-Regular.ttf"},
    {"name": "RockSalt-Regular.ttf", "url": "https://github.com/google/fonts/raw/main/ofl/rocksalt/RockSalt-Regular.ttf"},
]

def download_fonts():
    if not os.path.exists(settings.FONTS_DIR):
        os.makedirs(settings.FONTS_DIR)
        print(f"Created directory: {settings.FONTS_DIR}")

    print(f"Downloading {len(FONTS)} sample fonts...")
    for font in FONTS:
        target_path = os.path.join(settings.FONTS_DIR, font["name"])
        if os.path.exists(target_path):
            print(f"Skipping {font['name']}, already exists.")
            continue
            
        print(f"Downloading {font['name']}...")
        try:
            response = requests.get(font["url"])
            if response.status_code == 404:
                print(f"Failed to download {font['name']}: 404 Not Found (URL might be outdated)")
                continue
            response.raise_for_status()
            with open(target_path, "wb") as f:
                f.write(response.content)
            print(f"Successfully downloaded {font['name']}")
        except Exception as e:
            print(f"Failed to download {font['name']}: {e}")

if __name__ == "__main__":
    download_fonts()

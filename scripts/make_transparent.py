import os
from PIL import Image

def make_transparent(input_path, output_path):
    img = Image.open(input_path)
    img = img.convert("RGBA")
    datas = img.getdata()
    
    new_data = []
    for item in datas:
        r, g, b, a = item
        # Calculate luminosity
        luminosity = 0.299 * r + 0.587 * g + 0.114 * b
        
        # Smooth alpha mapping
        if luminosity < 15:
            new_data.append((r, g, b, 0))
        elif luminosity < 55:
            alpha = int((luminosity - 15) / (55 - 15) * 255)
            # Boost the color slightly in transition pixels to keep it vibrant
            scale = 255.0 / max(alpha, 1)
            new_data.append((r, g, b, alpha))
        else:
            new_data.append((r, g, b, 255))
            
    img.putdata(new_data)
    # Crop the image to remove empty space around the rings if needed
    # (Not strictly necessary if size is handled in CSS, but keeping it helps)
    img.save(output_path, "PNG")
    print(f"Saved transparent PNG to {output_path}")

if __name__ == "__main__":
    input_file = "assets/hero_rings_photoreal.png"
    output_file = "assets/hero_rings_photoreal.png"  # overwrite with transparent PNG
    make_transparent(input_file, output_file)

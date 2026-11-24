import os
import shutil

src_root = r"C:\Users\kmbb1\Downloads\3d Renders + layout-20261112T165106Z-1-001\3d Renders + layout"
dest_dir = r"C:\Users\kmbb1\.gemini\antigravity\scratch\boston-luxury-home\public\images\property"
gallery_dir = os.path.join(dest_dir, "gallery")
os.makedirs(gallery_dir, exist_ok=True)

# Key mappings for high performance & clean semantics
key_files = {
    "fwx9D.jpg": "hero-daylight.jpg",
    "IMG_0017.JPG": "hero-twilight.jpg",
    "8g0X2.jpg": "kitchen-main.jpg",
    "f27Ve.jpg": "living-room.jpg",
    "DMCPs.jpg": "master-bedroom.jpg",
    "C1Uv2 (1).jpg": "master-bedroom-alt.jpg",
    "976 Broadway 1 & 2 floor plan.png": "floorplan-levels-1-2.png",
    "976 Broadway walk-up attic.png": "floorplan-attic.png",
    "976 Broadway_ basement garage.png": "floorplan-garage-basement.png",
}

for src_name, target_name in key_files.items():
    p = os.path.join(src_root, src_name)
    if os.path.exists(p):
        target_path = os.path.join(dest_dir, target_name)
        shutil.copy2(p, target_path)
        print(f"Copied key asset: {src_name} -> {target_name}")
    else:
        print(f"Key asset not found: {src_name}")

# Copy all 3D renders into gallery folder
renders_dir = os.path.join(src_root, "3D renders")
if os.path.exists(renders_dir):
    for f in os.listdir(renders_dir):
        if f.lower().endswith(('.jpg', '.png', '.jpeg')):
            src = os.path.join(renders_dir, f)
            # sanitize name
            clean_name = f.replace(" ", "_").replace("(", "").replace(")", "").replace("'", "")
            dst = os.path.join(gallery_dir, clean_name)
            shutil.copy2(src, dst)
            print(f"Copied gallery asset: {f} -> {clean_name}")

print("Done copying all assets!")

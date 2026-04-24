import os
import shutil
import re

def audit_images():
    root_dir = r"d:\net_change"
    public_dir = os.path.join(root_dir, "public")
    src_dir = os.path.join(root_dir, "src")
    app_dir = os.path.join(root_dir, "app")
    download_dir = os.path.join(public_dir, "download")

    image_extensions = ('.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif', '.avif')
    code_extensions = ('.js', '.jsx', '.ts', '.tsx', '.css', '.scss', '.json')

    if not os.path.exists(download_dir):
        os.makedirs(download_dir)

    all_images = []
    for root, dirs, files in os.walk(public_dir):
        if "download" in root.split(os.sep):
            continue
        for file in files:
            if file.lower().endswith(image_extensions):
                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, public_dir).replace("\\", "/")
                
                # Precompute possible search strings for partial matching
                # e.g. "images/blog/pic.jpg" -> ["images/blog/pic.jpg", "blog/pic.jpg", "pic.jpg"]
                search_strings = []
                parts = rel_path.split('/')
                for i in range(len(parts)):
                    search_strings.append("/".join(parts[i:]))
                
                all_images.append({
                    "full_path": full_path,
                    "rel_path": rel_path,
                    "name": file,
                    "search_strings": search_strings
                })

    if not all_images:
        print(f"Total images: 0")
        print(f"Moved images count: 0")
        return

    code_search_dirs = []
    if os.path.exists(src_dir): code_search_dirs.append(src_dir)
    if os.path.exists(app_dir): code_search_dirs.append(app_dir)

    code_files = []
    for s_dir in code_search_dirs:
        for root, dirs, files in os.walk(s_dir):
            for file in files:
                if file.lower().endswith(code_extensions):
                    code_files.append(os.path.join(root, file))

    used_rel_paths = set()
    
    # Read all code content into a large list or just iterate
    # To be memory efficient, we can check line by line or file by file
    for code_file in code_files:
        try:
            with open(code_file, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
                for img in all_images:
                    if img["rel_path"] in used_rel_paths:
                        continue
                    
                    for s in img["search_strings"]:
                        if s in content:
                            used_rel_paths.add(img["rel_path"])
                            break
        except Exception:
            pass

    unused_images = [img for img in all_images if img["rel_path"] not in used_rel_paths]

    moved_count = 0
    for img in unused_images:
        target_path = os.path.join(download_dir, img["rel_path"])
        os.makedirs(os.path.dirname(target_path), exist_ok=True)
        try:
            shutil.move(img["full_path"], target_path)
            moved_count += 1
        except Exception:
            pass

    print(f"Total images: {len(all_images)}")
    print(f"Moved images count: {moved_count}")

if __name__ == "__main__":
    audit_images()

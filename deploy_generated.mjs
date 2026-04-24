import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const mapping = [
  { 
    src: 'C:/Users/User/.gemini/antigravity/brain/0892e0e6-b1d5-412f-b788-4b8173b1e334/hero_slide_2_infrastructure_1774606723848.png', 
    dest: 'public/images/home/hero_slide_2.webp' 
  },
  { 
    src: 'C:/Users/User/.gemini/antigravity/brain/0892e0e6-b1d5-412f-b788-4b8173b1e334/hero_about_collaboration_1774606743220.png', 
    dest: 'public/images/common/hero_about.webp' 
  }
];

async function process() {
  for (const item of mapping) {
    if (fs.existsSync(item.src)) {
      console.log(`Processing: ${item.src} -> ${item.dest}`);
      const dir = path.dirname(item.dest);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      
      await sharp(item.src)
        .webp({ quality: 85 })
        .toFile(item.dest);
      console.log(`Success: ${item.dest}`);
    } else {
      console.warn(`Source not found: ${item.src}`);
    }
  }
}

process();

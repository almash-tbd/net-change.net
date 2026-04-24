import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const blogMappings = [
  { slug: 'securing-remote-workforce', src: 'photo-1550751827-4bd374c3f58b.jpg' },
  { slug: 'future-of-cloud-computing', src: 'photo-1451187580459-43490279c0fa.jpg' },
  { slug: 'predictive-analytics-roi', src: 'photo-1551434678-e076c223a692.jpg' },
  { slug: 'ai-customer-service', src: 'photo-1531746790731-6c087fecd65a.jpg' },
  { slug: 'blockchain-enterprise-applications', src: 'photo-1639762681485-074b7f938ba0.jpg' },
  { slug: 'devops-best-practices', src: 'photo-1667372393119-3d4c48d07fc9.jpg' },
  { slug: 'edge-computing-iot', src: 'photo-1516259762381-22954d7d3ad2.jpg' },
  { slug: 'digital-accessibility-importance', src: 'photo-1516321318423-f06f85e504b3.jpg' },
  { slug: 'managing-data-migrations', src: 'photo-1544197150-b99a580bb7a8.jpg' },
  { slug: 'quantum-resilience-cybersecurity', src: 'photo-1573496359142-b8d87734a5a2.jpg' },
  { slug: 'sustainable-tech-green-coding', src: 'photo-1473341304170-971dccb5ac1e.jpg' },
  { slug: 'building-microservices-go', src: 'photo-1517694712202-14dd9538aa97.jpg' },
  { slug: 'no-code-enterprise-governance', src: 'photo-1552664730-d307ca884978.jpg' },
  { slug: 'ar-vr-manufacturing-training', src: 'photo-1592478411213-6153e4ebc07d.jpg' }
];

async function processBlogs() {
  const unsplashDir = 'public/images/unsplash';
  const blogDir = 'public/images/blog';
  
  if (!fs.existsSync(blogDir)) fs.mkdirSync(blogDir, { recursive: true });

  for (const item of blogMappings) {
    const srcPath = path.join(unsplashDir, item.src);
    const destName = `blog_${item.slug.replace(/-/g, '_')}.webp`;
    const destPath = path.join(blogDir, destName);
    
    if (fs.existsSync(srcPath)) {
      console.log(`Processing: ${item.src} -> ${destName}`);
      await sharp(srcPath)
        .webp({ quality: 85 })
        .toFile(destPath);
      console.log(`Success: ${destPath}`);
    } else {
      console.warn(`Source not found: ${srcPath}`);
    }
  }
}

processBlogs().catch(console.error);

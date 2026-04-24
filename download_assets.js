const https = require('https');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');

const imagesToDownload = [
  // Cyber Threat Intelligence
  { name: 'cyber-threat-intelligence-main.jpg', url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80' },
  { name: 'cyber-threat-intelligence-1.jpg', url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80' },
  { name: 'cyber-threat-intelligence-2.jpg', url: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1200&q=80' },
  // Enterprise Network Infrastructure
  { name: 'enterprise-network-main.jpg', url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80' },
  { name: 'enterprise-network-1.jpg', url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80' },
  { name: 'enterprise-network-2.jpg', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80' },
  // DevOps CI/CD
  { name: 'devops-cicd-main.jpg', url: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80' },
  { name: 'devops-cicd-1.jpg', url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80' },
  { name: 'devops-cicd-2.jpg', url: 'https://images.unsplash.com/photo-1481482203084-c9902be8fdd9?auto=format&fit=crop&w=1200&q=80' },
  // Cloud Data Center Migration
  { name: 'cloud-migration-main.jpg', url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80' },
  { name: 'cloud-migration-1.jpg', url: 'https://images.unsplash.com/photo-1624969862293-b749659ccc4e?auto=format&fit=crop&w=1200&q=80' },
  { name: 'cloud-migration-2.jpg', url: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1200&q=80' },
  // AI Customer Analytics
  { name: 'ai-analytics-main.jpg', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80' },
  { name: 'ai-analytics-1.jpg', url: 'https://images.unsplash.com/photo-1460925890917-4c622a5ae624?auto=format&fit=crop&w=1200&q=80' },
  { name: 'ai-analytics-2.jpg', url: 'https://images.unsplash.com/photo-1504868584819-f81d14e4b60c?auto=format&fit=crop&w=1200&q=80' },
];

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      // Check for redirects
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        return downloadImage(response.headers.location, filename).then(resolve).catch(reject);
      }
      
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
        return;
      }
      
      const file = fs.createWriteStream(filename);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filename, () => {}); // Delete the file async
      reject(err);
    });
  });
}

async function main() {
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  for (const img of imagesToDownload) {
    const dest = path.join(publicDir, img.name);
    console.log(`Downloading ${img.name}...`);
    try {
      await downloadImage(img.url, dest);
      console.log(`Success: ${img.name}`);
    } catch (err) {
      console.error(`Error downloading ${img.name}:`, err.message);
    }
  }
}

main();

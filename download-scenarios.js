const fs = require('fs');
const https = require('https');
const path = require('path');

const data = {
  "software-development": [
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80"
  ],
  "data-analytics-insights": [
    "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80"
  ],
  "api-development-integration": [
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80"
  ],
  "ui-ux-design": [
    "https://images.unsplash.com/photo-1586717701321-3f44a563cc4c?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80"
  ],
  "web-app-development": [
    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80"
  ],
  "cloud-computing-solutions": [
    "https://images.unsplash.com/photo-1667372283545-1261fb5c427a?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&q=80"
  ]
};

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

async function main() {
  for (const [slug, urls] of Object.entries(data)) {
    console.log(`Processing ${slug}...`);
    for (let i = 0; i < urls.length; i++) {
        const dest = path.join(__dirname, 'public', 'images', 'services', slug, 'scenarios', `scenario-${i+1}.png`);
        console.log(`Downloading to ${dest}`);
        try {
            await download(urls[i], dest);
        } catch (err) {
            console.error(`Failed to download ${urls[i]}: ${err.message}`);
        }
    }
  }
  console.log('All downloads task completed.');
}

main();

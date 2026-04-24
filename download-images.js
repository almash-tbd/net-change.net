const fs = require('fs');
const https = require('https');
const path = require('path');

const images = [
    ["https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600", "zero-trust-soc-main.jpg"],
    ["https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200", "zero-trust-soc-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200", "zero-trust-soc-gallery-2.jpg"],
    ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600", "predictive-bi-retail-main.jpg"],
    ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200", "predictive-bi-retail-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=1200", "predictive-bi-retail-gallery-2.jpg"],
    ["https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1600", "fintech-ux-redesign-main.jpg"],
    ["https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200", "fintech-ux-redesign-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1200", "fintech-ux-redesign-gallery-2.jpg"],
    ["https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=1600", "custom-saas-logistics-main.jpg"],
    ["https://images.unsplash.com/photo-1601662528567-526cd06f6582?auto=format&fit=crop&q=80&w=1200", "custom-saas-logistics-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1586528116311-ad86d304918e?auto=format&fit=crop&q=80&w=1200", "custom-saas-logistics-gallery-2.jpg"],
    ["https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600", "smart-factory-iot-main.jpg"],
    ["https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&q=80&w=1200", "smart-factory-iot-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200", "smart-factory-iot-gallery-2.jpg"],
    ["https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1600", "sd-wan-backbone-main.jpg"],
    ["https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200", "sd-wan-backbone-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200", "sd-wan-backbone-gallery-2.jpg"],
    ["https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=1600", "multi-cloud-cicd-main.jpg"],
    ["https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200", "multi-cloud-cicd-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200", "multi-cloud-cicd-gallery-2.jpg"],
    ["https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=1200", "enterprise-cloud-migration-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=1200", "enterprise-cloud-migration-gallery-2.jpg"],
    ["https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1600", "gen-ai-customer-intel-main.jpg"],
    ["https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200", "gen-ai-customer-intel-gallery-1.jpg"],
    ["https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=1200", "gen-ai-customer-intel-gallery-2.jpg"]
];

const destDir = path.join(__dirname, 'public', 'images', 'projects');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

async function download(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to get '${url}' (status code: ${response.statusCode})`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => {});
            reject(err);
        });
    });
}

async function run() {
    for (const [url, name] of images) {
        const dest = path.join(destDir, name);
        console.log(`Downloading ${name}...`);
        try {
            await download(url, dest);
        } catch (err) {
            console.error(`Error downloading ${name}: ${err.message}`);
        }
    }
    console.log('All downloads finished.');
}

run();

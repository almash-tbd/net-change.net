import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SRC_UNSPLASH = 'public/images/unsplash';
const SRC_SERVICES = 'public/images/services';
const DEST_BASE = 'public/images';

const mapping = [
  // BLOG IMAGES
  { src: 'unsplash/photo-1563986768609-322da13575f3.jpg', dest: 'blog/hero_security.webp' },
  { src: 'unsplash/photo-1494790108377-be9c29b29330.jpg', dest: 'blog/author_sarah.webp' },
  { src: 'unsplash/photo-1550751827-4bd374c3f58b.jpg', dest: 'blog/sub_security.webp' },
  { src: 'unsplash/photo-1451187580459-43490279c0fa.jpg', dest: 'blog/hero_cloud.webp' },
  { src: 'unsplash/photo-1472099645785-5658abf4ff4e.jpg', dest: 'blog/author_david.webp' },
  { src: 'unsplash/photo-1516321318423-f06f85e504b3.jpg', dest: 'blog/sub_cloud.webp' },
  { src: 'unsplash/photo-1551288049-bbbda5366391.jpg', dest: 'blog/hero_data.webp' },
  { src: 'unsplash/photo-1573496359142-b8d87734a5a2.jpg', dest: 'blog/author_elena.webp' },
  { src: 'unsplash/photo-1531746790731-6c087fecd65a.jpg', dest: 'blog/hero_ai.webp' },
  { src: 'unsplash/photo-1500648767791-00dcc994a43e.jpg', dest: 'blog/author_james.webp' },
  { src: 'unsplash/photo-1639762681485-074b7f938ba0.jpg', dest: 'blog/hero_blockchain.webp' },
  { src: 'unsplash/photo-1507003211169-0a1dd7228f2d.jpg', dest: 'blog/author_marcus.webp' },
  { src: 'unsplash/photo-1667372393119-3d4c48d07fc9.jpg', dest: 'blog/hero_devops.webp' },
  { src: 'unsplash/photo-1539571696357-5a69c17a67c6.jpg', dest: 'blog/author_robert.webp' },
  { src: 'unsplash/photo-1558494949-ef010cbdcc51.jpg', dest: 'blog/hero_edge.webp' },
  { src: 'unsplash/photo-1506794778202-cad84cf45f1d.jpg', dest: 'blog/author_liam.webp' },
  { src: 'unsplash/photo-1586717791821-3f44a563eb4c.jpg', dest: 'blog/hero_ux.webp' },
  { src: 'unsplash/photo-1438761681033-6461ffad8d80.jpg', dest: 'blog/author_sophie.webp' },
  { src: 'unsplash/photo-1544197150-b99a580bb7a8.jpg', dest: 'blog/hero_migration.webp' },
  { src: 'unsplash/photo-1573497019940-1c28c88b4f3e.jpg', dest: 'blog/author_anya.webp' },
  { src: 'unsplash/photo-1473341304170-971dccb5ac1e.jpg', dest: 'blog/hero_sustainable.webp' },
  { src: 'unsplash/photo-1520341280432-4749d4d7bcf9.jpg', dest: 'blog/author_oliver.webp' },
  { src: 'unsplash/photo-1516259762381-22954d7d3ad2.jpg', dest: 'blog/hero_microservices.webp' },
  { src: 'unsplash/photo-1519085360753-af0119f7cbe7.jpg', dest: 'blog/author_viktor.webp' },
  { src: 'unsplash/photo-1552664730-d307ca884978.jpg', dest: 'blog/hero_nocode.webp' },
  { src: 'unsplash/photo-1580489944761-15a19d654956.jpg', dest: 'blog/author_isabella.webp' },
  { src: 'unsplash/photo-1592478411213-6153e4ebc07d.jpg', dest: 'blog/hero_arvr.webp' },
  { src: 'unsplash/photo-1599566150163-29194dcaad36.jpg', dest: 'blog/author_elena_p.webp' },
  { src: 'unsplash/photo-1517694712202-14dd9538aa97.jpg', dest: 'blog/hero_languages.webp' },
  { src: 'unsplash/photo-1535713875002-d1d0cf377fde.jpg', dest: 'blog/author_alex.webp' },

  // SERVICES IMAGES (local sources)
  { src: 'services/cloud-migration.png', dest: 'services/hero_cloud_migration.webp' },
  { src: 'services/cyber-security.png', dest: 'services/hero_security.webp' },
  { src: 'services/data-analytics.png', dest: 'services/hero_analytics.webp' },
  { src: 'services/software-development.png', dest: 'services/hero_software.webp' },
  { src: 'services/managed-it.png', dest: 'services/hero_managed_it.webp' },
  { src: 'services/network-infrastructure.png', dest: 'services/hero_network.webp' },
  { src: 'services/ai-ml.png', dest: 'services/hero_ai_ml.webp' },
  { src: 'services/iot.png', dest: 'services/hero_iot.webp' },
  { src: 'services/devops.png', dest: 'services/hero_devops.webp' },
  { src: 'services/ui-ux.png', dest: 'services/hero_ui_ux.webp' },
  { src: 'services/blockchain.png', dest: 'services/hero_blockchain.webp' },
  { src: 'services/erp.png', dest: 'services/hero_erp.webp' },
  { src: 'services/services-hero.png', dest: 'services/landing_hero.webp' },

  // HOME IMAGES
  { src: 'unsplash/photo-1519389950473-47ba0277781c.jpg', dest: 'home/hero_slide_1.webp' },
  { src: 'unsplash/photo-1517245386807-bb43f82c33c4.jpg', dest: 'home/hero_slide_2.webp' },
  { src: 'unsplash/photo-1550751827-4bd374c3f58b.jpg', dest: 'home/hero_slide_3.webp' },
  { src: 'unsplash/photo-1499750310107-5fef28a66643.jpg', dest: 'blog/listing_hero.webp' },
  { src: 'unsplash/photo-1542744173-8e7e53415bb0.jpg', dest: 'blog/listing_secondary.webp' },
  { src: 'unsplash/photo-1558494949-ef010cbdcc51.jpg', dest: 'projects/hero_network_expansion.webp' },
  { src: 'unsplash/photo-1544197150-b99a580bb7a8.jpg', dest: 'projects/gallery_network_1.webp' },
  { src: 'unsplash/photo-1551434678-e076c223a692.jpg', dest: 'projects/gallery_network_2.webp' },
  { src: 'unsplash/photo-1580674285054-bed31e145f59.jpg', dest: 'projects/hero_fleet.webp' },
  { src: 'unsplash/photo-1611162617474-5b21e879e113.jpg', dest: 'projects/hero_social_backend.webp' },
  { src: 'unsplash/photo-1540575861501-7c9121d2a86a.jpg', dest: 'projects/hero_virtual_event.webp' },
  { src: 'unsplash/photo-1460925895917-afdab827c52f.jpg', dest: 'projects/hero_custom_crm.webp' },
  { src: 'unsplash/photo-1576091160550-2173599211d0.jpg', dest: 'projects/hero_healthcare.webp' },
  { src: 'unsplash/photo-1522071820081-009f0129c71c.jpg', dest: 'common/hero_about.webp' },
  { src: 'unsplash/photo-1560250097-0b93528c311a.jpg', dest: 'common/team_1.webp' },
  { src: 'unsplash/photo-1498050108023-c5249f4df085.jpg', dest: 'services/web_dev.webp' },
  { src: 'unsplash/photo-1551650975-87deedd944c3.jpg', dest: 'services/mobile_dev.webp' },
  { src: 'unsplash/photo-1667372393119-3d4ef4e7ec.jpg', dest: 'services/devops_alt.webp' },
  { src: 'unsplash/photo-1677442136019-21780ecad995.jpg', dest: 'services/ai_ml_alt.webp' },
  { src: 'unsplash/photo-1551288049-bebda4e38f71.jpg', dest: 'services/saas_dev.webp' },
  { src: 'unsplash/photo-1454165833762-b376b42b4b82.jpg', dest: 'services/consulting.webp' },
  { src: 'unsplash/photo-1581091226825-a6a2a5aee158.jpg', dest: 'services/qa_testing.webp' },
  { src: 'unsplash/photo-1472851294608-062f824d29cc.jpg', dest: 'services/ecommerce.webp' },
  { src: 'unsplash/photo-1518186285589-2f7649de83e0.jpg', dest: 'common/data_fabric.webp' },
  { src: 'unsplash/photo-1497366216548-37526070297c.jpg', dest: 'common/office_gradient.webp' },
  { src: 'unsplash/photo-1544197150-b99a580bb7a8.jpg', dest: 'blog/sub_it_infrastructure.webp' },
  { src: 'unsplash/photo-1473341304170-971dccb5ac1e.jpg', dest: 'blog/sub_renewable_energy.webp' },
  { src: 'unsplash/photo-1516259762381-22954d7d3ad2.jpg', dest: 'blog/sub_code_logic.webp' },
  { src: 'unsplash/photo-1423666639041-f56000c27a9a.jpg', dest: 'contact/hero_contact.webp' },
  { src: 'unsplash/photo-1499750310107-5fef28a66643.jpg', dest: 'blog/hero_listing.webp' },
  { src: 'unsplash/photo-1500648767791-00dcc994a43e.jpg', dest: 'common/team_3.webp' },
  { src: 'unsplash/photo-1534528741775-53994a69daeb.jpg', dest: 'common/team_4.webp' },
  { src: 'unsplash/photo-1551288049-bbbda5366391.jpg', dest: 'blog/sub_data_pulse.webp' },
  { src: 'unsplash/photo-1531746790731-6c087fecd65a.jpg', dest: 'blog/sub_mobile_ui.webp' },
  { src: 'unsplash/photo-1667372393119-3d4c48d07fc9.jpg', dest: 'blog/sub_cloud_infrastructure.webp' },
];

async function optimize() {
  for (const item of mapping) {
    const srcPath = path.join('public/images', item.src);
    const destPath = path.join(DEST_BASE, item.dest);
    const destDir = path.dirname(destPath);

    if (!fs.existsSync(srcPath)) {
      console.warn(`Source not found: ${srcPath}`);
      continue;
    }

    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }

    console.log(`Optimizing: ${srcPath} -> ${destPath}`);
    try {
      await sharp(srcPath)
        .webp({ quality: 80 })
        .toFile(destPath);
    } catch (err) {
      console.error(`Error optimizing ${srcPath}:`, err);
    }
  }
}

optimize().then(() => console.log('Optimization complete!'));

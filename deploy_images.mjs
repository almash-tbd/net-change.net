import fs from 'fs';
import path from 'path';

const artifactsDir = 'C:\\Users\\User\\.gemini\\antigravity\\brain\\ea5c325c-4bae-477b-8d04-e41ce1bc5e38';
const targetDir = path.resolve('public', 'images', 'blogs');

const mapping = {
  'web_dev_blog_1776925485877.png': 'web-dev.png',
  'app_dev_blog_1776925505507.png': 'app-dev.png',
  'ui_ux_blog_1776925524596.png': 'ui-ux.png',
  'backend_dev_blog_1776925541761.png': 'backend-dev.png',
  'cloud_devops_blog_1776925559608.png': 'cloud-devops.png',
  'api_dev_blog_1776925576670.png': 'api-dev.png',
  'system_design_blog_1776925597044.png': 'system-design.png',
  'performance_blog_1776925614941.png': 'performance.png',
  'security_blog_1776925632812.png': 'security.png',
  'author_marcus_chen_1776925733918.png': 'marcus.png'
};

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

for (const [artifact, target] of Object.entries(mapping)) {
  const src = path.join(artifactsDir, artifact);
  const dest = path.join(targetDir, target);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied ${artifact} to ${target}`);
  } else {
    console.error(`Artifact missing: ${src}`);
  }
}

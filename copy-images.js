const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\User\\.gemini\\antigravity\\brain\\938bacda-fd55-46ff-ad7a-79e21851a5d1';
const destDir = path.join(__dirname, 'public', 'images', 'projects');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

const mapping = {
    "zero_trust_soc_main_1776346556229.png": "zero-trust-soc-main.png",
    "zero_trust_soc_gallery_1_1776346573489.png": "zero-trust-soc-gallery-1.png",
    "zero_trust_soc_gallery_2_1776346589159.png": "zero-trust-soc-gallery-2.png",
    "predictive_bi_retail_main_1776346613929.png": "predictive-bi-retail-main.png",
    "predictive_bi_retail_gallery_1_1776346630042.png": "predictive-bi-retail-gallery-1.png",
    "predictive_bi_retail_gallery_2_1776346646471.png": "predictive-bi-retail-gallery-2.png",
    "fintech_ux_redesign_main_1776346665014.png": "fintech-ux-redesign-main.png",
    "fintech_ux_redesign_gallery_1_1776346682174.png": "fintech-ux-redesign-gallery-1.png",
    "fintech_ux_redesign_gallery_2_1776346700199.png": "fintech-ux-redesign-gallery-2.png",
    "custom_saas_logistics_main_1776346720803.png": "custom-saas-logistics-main.png",
    "custom_saas_logistics_gallery_1_1776346741107.png": "custom-saas-logistics-gallery-1.png",
    "custom_saas_logistics_gallery_2_1776346758398.png": "custom-saas-logistics-gallery-2.png",
    "smart_factory_iot_main_1776346774454.png": "smart-factory-iot-main.png",
    "smart_factory_iot_gallery_1_1776346792333.png": "smart-factory-iot-gallery-1.png",
    "smart_factory_iot_gallery_2_1776346809191.png": "smart-factory-iot-gallery-2.png",
    "sd_wan_backbone_main_1776346824107.png": "sd-wan-backbone-main.png",
    "sd_wan_backbone_gallery_1_1776346842706.png": "sd-wan-backbone-gallery-1.png"
};

let log = '';

Object.keys(mapping).forEach(srcName => {
    const src = path.join(srcDir, srcName);
    const dest = path.join(destDir, mapping[srcName]);
    log += `Copying ${srcName} to ${mapping[srcName]}...\n`;
    try {
        if (fs.existsSync(src)) {
            fs.copyFileSync(src, dest);
            log += `Successfully copied ${mapping[srcName]}.\n`;
        } else {
            log += `Source file NOT FOUND: ${src}\n`;
        }
    } catch (err) {
        log += `Error copying ${srcName}: ${err.message}\n`;
    }
});

fs.writeFileSync(path.join(__dirname, 'copy_report.txt'), log);
console.log('Report written to copy_report.txt');

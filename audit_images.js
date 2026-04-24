const fs = require('fs');
const p = require('path');

function getF(d, a = []) {
    try {
        fs.readdirSync(d).forEach(f => {
            let fp = p.join(d, f);
            if (fs.statSync(fp).isDirectory()) getF(fp, a);
            else a.push(fp);
        });
    } catch (e) {}
    return a;
}

const root = 'd:/net_change';
const publicDir = p.join(root, 'public');
const srcDirs = [p.join(root, 'src'), p.join(root, 'app')];

const imgs = getF(publicDir).filter(f => f.match(/\.(png|jpe?g|webp|svg|gif|avif)$/i) && !f.includes('download') && !f.includes('unused'));
const srcF = [];
srcDirs.forEach(d => getF(d, srcF));
const filteredSrcF = srcF.filter(f => f.match(/\.(js|jsx|ts|tsx|css|scss|json)$/i));

console.log(`Found ${imgs.length} images and ${filteredSrcF.length} source files.`);

const strings = new Set();
filteredSrcF.forEach(f => {
    try {
        const c = fs.readFileSync(f, 'utf8');
        const m = c.match(/["'`]([a-zA-Z0-9_\-\.\/]+)["'Base64`]/g);
        if (m) m.forEach(s => {
            let clean = s.slice(1, -1);
            if (clean.length > 2) strings.add(clean);
        });
    } catch (e) {}
});

let unused = [];
let kept = [];

imgs.forEach(i => {
    let bn = p.basename(i);
    let s = i.replace(/\\/g, '/').replace(publicDir.replace(/\\/g, '/'), '');
    if (!s.startsWith('/')) s = '/' + s;
    let d = p.dirname(s);
    let used = false;
    
    if (strings.has(bn) || strings.has(s) || strings.has(s.substring(1))) {
        used = true;
    } else {
        for (let st of strings) {
            if (st.endsWith(bn) || st === s || (d !== '/' && d !== '.' && st.includes(d + '/'))) {
                used = true;
                break;
            }
        }
    }
    
    if (used) kept.push(i);
    else unused.push(i);
});

console.log(`Used: ${kept.length}, Unused: ${unused.length}`);

// DO NOT move yet, just output the list
console.log('---UNUSED_START---');
unused.forEach(u => console.log(u));
console.log('---UNUSED_END---');

const report = {
    total: imgs.length,
    usedCount: kept.length,
    unusedCount: unused.length,
    unused: unused.map(u => u.replace(publicDir + p.sep, '')),
};

fs.writeFileSync(p.join(root, 'image_audit_results.json'), JSON.stringify(report, null, 2));
console.log('Results written to image_audit_results.json');

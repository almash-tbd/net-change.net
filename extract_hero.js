const { execSync } = require('child_process');
const fs = require('fs');
try {
    const data = execSync('git show HEAD~1:src/sections/Hero.tsx').toString();
    fs.writeFileSync('D:/net_change/old_hero.txt', data);
} catch (e) {
    fs.writeFileSync('D:/net_change/old_hero_error.txt', e.message);
}

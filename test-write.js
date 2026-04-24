const fs = require('fs');
const path = require('path');
const dest = path.join(__dirname, 'public', 'images', 'services', 'software-development', 'scenarios', 'test.txt');
try {
    fs.writeFileSync(dest, 'test');
    console.log(`Success: ${dest}`);
} catch (err) {
    console.error(`Error: ${err.message}`);
}

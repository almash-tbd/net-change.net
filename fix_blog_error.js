const fs = require('fs');
const path = 'd:/net_change/src/data/site-data.ts';
let content = fs.readFileSync(path, 'utf8');

// 1. Add 'thread' to the BlogPost interface
content = content.replace(
  'date: string;',
  'date: string;\n  thread?: any;'
);

// 2. Fix the line 667 (if it's a typo or broken property)
// If it's "date: '...', thread", change it to "date: '...', thread: null" or just remove it if it's a typo.
// However, the error says 'thread' does not exist, so adding it to the interface (Step 1) should fix it.
// But we should also make sure line 667 is valid syntax.
content = content.replace(
  /, thread/g,
  ', thread: null' // Change the loose 'thread' to a valid key-value pair
);

fs.writeFileSync(path, content, 'utf8');
console.log('File updated successfully');

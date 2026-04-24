const fs = require('fs');
const path = require('path');

const dirsToRename = [
  { old: 'src/app/why-choose-us', new: 'src/app/_why-choose-us' },
  { old: 'src/app/team', new: 'src/app/_team' }
];

dirsToRename.forEach(dir => {
  const oldPath = path.join(process.cwd(), dir.old);
  const newPath = path.join(process.cwd(), dir.new);
  
  if (fs.existsSync(oldPath)) {
    try {
      fs.renameSync(oldPath, newPath);
      console.log(`Successfully renamed ${dir.old} to ${dir.new}`);
    } catch (err) {
      console.error(`Error renaming ${dir.old}:`, err.message);
    }
  } else {
    console.log(`Directory ${dir.old} does not exist.`);
  }
});

const fs = require('fs');
const path = require('path');

// Mocking the getLandingPageData if we can't run the TS one
// But let's try to just read the public dir again to be sure about the name
const publicDir = path.join(process.cwd(), 'public');
const files = fs.readdirSync(publicDir);
console.log('Public files:', files);

if (files.includes('logo.png')) {
  console.log('logo.png exists in public');
} else {
  console.log('logo.png MISSING in public');
}

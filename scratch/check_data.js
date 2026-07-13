const { getLandingPageData } = require('./src/lib/data');

async function checkData() {
  const data = await getLandingPageData();
  console.log('Business Name:', data.businessName);
  console.log('Logo Image:', data.images?.find(img => img.slotName === 'logo-image'));
  console.log('Theme Data:', data.themeData);
}

checkData();

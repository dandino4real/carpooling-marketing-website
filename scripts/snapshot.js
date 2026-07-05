const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1080 });
  
  console.log('Taking screenshot of Home Page...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'home.png', fullPage: true });

  console.log('Taking screenshot of Search Page...');
  await page.goto('http://localhost:3000/search', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'search.png', fullPage: true });

  console.log('Taking screenshot of Register Page...');
  await page.goto('http://localhost:3000/register', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'register.png', fullPage: true });

  console.log('Taking screenshot of Success Page...');
  await page.goto('http://localhost:3000/success', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'success.png', fullPage: true });

  await browser.close();
  console.log('Done.');
})();

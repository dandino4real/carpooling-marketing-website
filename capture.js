const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({width: 1440, height: 1600});
  await page.goto('http://localhost:3000', {waitUntil: 'networkidle0'});
  await new Promise(resolve => setTimeout(resolve, 2000));
  await page.screenshot({path: '/Users/mac/Desktop/carpooling/carpooling-marketing-site/homepage-screenshot.png'});
  await browser.close();
})();

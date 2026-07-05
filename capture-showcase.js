const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({width: 1440, height: 1000});
  await page.goto('http://localhost:3000', {waitUntil: 'networkidle0'});
  
  // Wait for the showcase section to load
  await page.waitForSelector('.showcaseGrid', { timeout: 5000 }).catch(() => {});
  
  // Scroll to showcase section
  await page.evaluate(() => {
    const el = document.querySelector('h2:contains("Showcase")') || document.querySelector('.showcaseGrid') || document.querySelectorAll('section')[2];
    if (el) el.scrollIntoView();
  });
  
  await new Promise(r => setTimeout(r, 1000));
  
  // Try to find the section containing the mockups
  const element = await page.$('.showcaseGrid') || await page.$('body');
  await element.screenshot({path: '/Users/mac/Desktop/carpooling/carpooling-marketing-site/showcase-screenshot.png'});
  await browser.close();
})();

import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1080 });
await page.goto('http://localhost:3000/logo-export.html', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 1200));
await page.screenshot({ path: './logo-cmautomates.png', clip: { x: 0, y: 0, width: 1080, height: 1080 }, omitBackground: true });
await browser.close();
console.log('Done — logo-cmautomates.png saved');

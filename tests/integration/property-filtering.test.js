const puppeteer = require('puppeteer');

describe('Property Filtering', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    page = await browser.newPage();
  });

  it('should filter properties based on radius slider', async () => {
    await page.goto(process.env.APP_URL || 'http://app:3006/properties');
    await page.waitForSelector('[data-testid="map-loaded"]', { timeout: 30000 });

    // Get initial count of properties
    const initialCount = (await page.$$('[data-testid^="property-card-"]')).length;

    // Move the slider (Requirement 13)
    const slider = await page.$('[data-testid="search-radius-slider"]');
    await slider.hover();
    await page.mouse.down();
    await page.mouse.move(100, 0); // Simulate moving the slider
    await page.mouse.up();

    // Wait for the results-count to update
    await page.waitForFunction(
      (oldVal) => document.querySelector('[data-testid="results-count"]').innerText !== oldVal,
      {},
      initialCount.toString()
    );

    const newCount = (await page.$$('[data-testid^="property-card-"]')).length;
    console.log(`Initial: ${initialCount}, After Filter: ${newCount}`);
    expect(newCount).not.toBe(initialCount);
  });

  afterAll(async () => {
    await browser.close();
  });
});
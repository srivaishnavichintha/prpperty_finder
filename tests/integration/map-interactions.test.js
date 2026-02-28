const puppeteer = require('puppeteer');

describe('Map Interactions', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ args: ['--no-sandbox'] });
    page = await browser.newPage();
  });

  it('should highlight the property card when a map marker is clicked', async () => {
    await page.goto(process.env.APP_URL || 'http://app:3006/properties');
   await page.waitForSelector('[data-testid="map-loaded"]', { timeout: 30000 });

    // Requirement 15: Select the first marker and click it
    const markerSelector = '[data-testid="map-marker-1"]';
    await page.waitForSelector(markerSelector);
    await page.click(markerSelector);

    // Assert that the corresponding property card has the 'highlighted' class
    const isHighlighted = await page.evaluate(() => {
      const card = document.querySelector('[data-testid="property-card-1"]');
      return card.classList.contains('highlighted');
    });

    expect(isHighlighted).toBe(true);
  });

  afterAll(() => browser.close());
});
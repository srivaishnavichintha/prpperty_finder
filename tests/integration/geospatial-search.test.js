const puppeteer = require('puppeteer');

describe('Geospatial Boundary Search', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    page = await browser.newPage();
  });

  it('should filter properties when a polygon is drawn on the map', async () => {
    await page.goto(process.env.APP_URL || 'http://app:3006/properties');
 await page.waitForSelector('[data-testid="map-loaded"]', { timeout: 30000 });

    // Requirement 14: Click the draw button
    await page.click('[data-testid="draw-boundary-button"]');

    // Simulate clicking 4 points on the map to create a square
    // We click the center of the screen area
    await page.mouse.click(500, 300);
    await page.mouse.click(600, 300);
    await page.mouse.click(600, 400);
    await page.mouse.click(500, 400);
    await page.mouse.click(500, 300); // Close the polygon

    // Wait for the 'boundary-active' indicator we added in Step 6
    await page.waitForSelector('[data-testid="boundary-active"]');

    const visibleProperties = await page.$$('[data-testid^="property-card-"]');
    console.log(`Properties within boundary: ${visibleProperties.length}`);
    
    expect(visibleProperties.length).toBeGreaterThan(0);
  });

  afterAll(() => browser.close());
});
const puppeteer = require('puppeteer');

describe('Map Initialization', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    page = await browser.newPage();
  });

  it('should display the map and markers for properties', async () => {
    await page.goto(process.env.APP_URL || 'http://localhost:3006/properties');
    
    // Requirement 6: Wait for the indicator we built in Step 4
    await page.waitForSelector('[data-testid="map-loaded"]', { timeout: 30000 });
    
    // Check for markers
    const markers = await page.$$('[data-testid^="map-marker-"]');
    expect(markers.length).toBeGreaterThan(0);
  });

  afterAll(async () => {
    await browser.close();
  });
});
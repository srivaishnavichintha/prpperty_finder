const puppeteer = require('puppeteer');

describe('Location Autocomplete', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    page = await browser.newPage();
  });

  it('should center the map when an autocomplete suggestion is selected', async () => {
    await page.goto(`${process.env.APP_URL || 'http://app:3006'}/properties`);
    await page.waitForSelector('[data-testid="map-loaded"]', { timeout: 30000 });

    const autocomplete = '[data-testid="location-autocomplete"]';
    await page.type(autocomplete, 'San Francisco');

    // Wait for the specific suggestion ID required by the contract
    await page.waitForSelector('[data-testid="autocomplete-suggestion-0"]');
    await page.click('[data-testid="autocomplete-suggestion-0"]');

    // Verify coordinates via the window bridge
    const mapCenter = await page.evaluate(() => window.mapboxMap.getCenter());
    
    // Check if map center is approximately SF
    expect(mapCenter.lng).toBeCloseTo(-122.4194, 1);
    expect(mapCenter.lat).toBeCloseTo(37.7749, 1);
  });

  afterAll(() => browser.close());
});
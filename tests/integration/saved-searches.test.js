const puppeteer = require('puppeteer');

describe('Saved Searches', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ args: ['--no-sandbox'] });
    page = await browser.newPage();
  });

  it('should save a search and load it back correctly', async () => {
    await page.goto(`${process.env.APP_URL}/properties`);
    await page.waitForSelector('[data-testid="map-loaded"]', { timeout: 30000 });
    // 1. Set a filter
    await page.type('[data-testid="price-min-input"]', '500000');
    
    // 2. Click Save (Requirement 16)
    await page.click('[data-testid="save-search-button"]');

    // 3. Navigate to Saved Searches page (Requirement 9)
    await page.goto(`${process.env.APP_URL}/saved-searches`);
    await page.waitForSelector('[data-testid^="saved-search-"]');

    // 4. Load the search
    await page.click('[data-testid^="load-search-"]');

    // 5. Verify we are back and filter is restored
    await page.waitForSelector('[data-testid="properties-container"]');
    const priceVal = await page.$eval('[data-testid="price-min-input"]', el => el.value);
    expect(priceVal).toBe('500000');
  });

  afterAll(() => browser.close());
});
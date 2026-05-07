class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async click(selector) {
    await this.page.click(selector);
  }

  async fill(selector, text) {
    await this.page.fill(selector, text);
  }

  async getText(selector) {
    return await this.page.textContent(selector);
  }

  async isVisible(selector) {
    return await this.page.isVisible(selector);
  }

  async waitForElement(selector, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  async doubleClick(selector) {
    await this.page.dblclick(selector);
  }

  async hover(selector) {
    await this.page.hover(selector);
  }

  async getAttribute(selector, attribute) {
    return await this.page.getAttribute(selector, attribute);
  }

  async isElementPresent(selector) {
    const element = await this.page.querySelector(selector);
    return element !== null;
  }

  async takeScreenshot(filename) {
    await this.page.screenshot({ path: filename, fullPage: true });
  }
}

module.exports = BasePage;

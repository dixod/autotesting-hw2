const BasePage = require('./BasePage');

class TooltipsPage extends BasePage {
  constructor(page) {
    super(page);
    this.hoverButtonSelector = '#toolTipButton';
    this.textFieldSelector = '#toolTipTextField';
    this.contraryLinkSelector = '#texToolTopContainer a';
    this.tooltipSelector = '.tooltip-inner';
  }

  async gotoTooltipsPage() {
    await this.goto('https://demoqa.com/tool-tips');
  }

  async hoverOnButton() {
    await this.hoverLocatorForTooltip(this.page.locator(this.hoverButtonSelector));
  }

  async hoverOnTextField() {
    await this.hoverLocatorForTooltip(this.page.locator(this.textFieldSelector));
  }

  async hoverOnContraryText() {
    await this.hoverOverLinkByIndex(0);
  }

  async hoverOnSection() {
    await this.hoverOverLinkByIndex(1);
  }

  async getTooltipText() {
    return await this.page.locator(this.tooltipSelector).innerText();
  }

  async isTooltipVisible() {
    return await this.isVisible(this.tooltipSelector);
  }

  async hoverOverLinkByIndex(index) {
    const link = this.page.locator(this.contraryLinkSelector).nth(index);
    await this.hoverLocatorForTooltip(link);
  }

  async hoverLocatorForTooltip(locator) {
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.scrollIntoViewIfNeeded();
  
    for (let attempt = 0; attempt < 3; attempt++) {
      const box = await locator.boundingBox();
      await this.page.mouse.move(0, 0);
      await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);

      try {
        await this.page.locator(this.tooltipSelector).waitFor({ state: 'visible', timeout: 5000 });
        return;
      } catch (error) {
        if (attempt === 2) {
          throw error;
        }
      }
    }
  }
}

module.exports = TooltipsPage;

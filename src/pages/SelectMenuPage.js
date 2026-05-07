const BasePage = require('./BasePage');

class SelectMenuPage extends BasePage {
  constructor(page) {
    super(page);
    this.selectValueSelector = '#withOptGroup';
    this.selectOneSelector = '#selectOne';
    this.oldStyleSelectSelector = '#oldSelectMenu';
    this.multiselectInputSelector = '#react-select-4-input';
    this.multiselectValueSelector = '[class*="multiValue"]';
  }

  async gotoSelectMenuPage() {
    await this.goto('https://demoqa.com/select-menu');
  }

  async selectValue(value) {
    await this.page.click(this.selectValueSelector);
    await this.page.getByText(value, { exact: true }).click();
  }

  async selectOne(option) {
    await this.page.click(this.selectOneSelector);
    await this.page.getByText(option, { exact: true }).click();
  }

  async selectOldStyleMenu(color) {
    await this.page.selectOption(this.oldStyleSelectSelector, { label: color });
  }

  async selectMultipleOptions(options) {
    for (const option of options) {
      await this.page.locator(this.multiselectInputSelector).click();
      await this.page.locator('[id^="react-select-4-option-"]').filter({ hasText: option }).click();
    }
  }

  async getSelectedValueText() {
    return await this.getReactSelectControlText(this.selectValueSelector);
  }

  async getSelectedOneText() {
    return await this.getReactSelectControlText(this.selectOneSelector);
  }

  async getOldStyleSelectedText() {
    return await this.page.locator(`${this.oldStyleSelectSelector} option:checked`).textContent();
  }

  async getMultiSelectedValues() {
    return await this.page.locator(this.multiselectValueSelector).allTextContents();
  }

  async isSelectValueOptionVisible(option) {
    await this.page.locator(this.selectValueSelector).click();
    return await this.page.getByText(option, { exact: true }).isVisible();
  }

  async getReactSelectControlText(selector) {
    const selectedValue = this.page.locator(`${selector} [class*="singleValue"]`);

    if (await selectedValue.isVisible()) {
      return await selectedValue.innerText();
    }

    return await this.page.locator(`${selector} [class*="placeholder"]`).innerText();
  }
}

module.exports = SelectMenuPage;

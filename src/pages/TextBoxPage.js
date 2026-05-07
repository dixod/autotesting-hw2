const BasePage = require('./BasePage');

class TextBoxPage extends BasePage {
  constructor(page) {
    super(page);
    this.fullNameSelector = '#userName';
    this.emailSelector = '#userEmail';
    this.currentAddressSelector = '#currentAddress';
    this.permanentAddressSelector = '#permanentAddress';
    this.submitButtonSelector = '#submit';
    this.outputSelector = '#output';
  }

  async gotoTextBoxPage() {
    await this.goto('https://demoqa.com/text-box');
  }

  async fillFullName(fullName) {
    await this.fill(this.fullNameSelector, fullName);
  }

  async fillEmail(email) {
    await this.fill(this.emailSelector, email);
  }

  async fillCurrentAddress(address) {
    await this.fill(this.currentAddressSelector, address);
  }

  async fillPermanentAddress(address) {
    await this.fill(this.permanentAddressSelector, address);
  }

  async submitForm() {
    await this.click(this.submitButtonSelector);
  }

  async getOutput() {
    return await this.getText(this.outputSelector);
  }

  async isOutputVisible() {
    return await this.isVisible(this.outputSelector);
  }

  async hasEmailValidationError() {
    const className = await this.page.locator(this.emailSelector).getAttribute('class');
    return className.includes('field-error');
  }
}

module.exports = TextBoxPage;

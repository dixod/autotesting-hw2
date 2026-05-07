const BasePage = require('./BasePage');

class AlertsPage extends BasePage {
  constructor(page) {
    super(page);
    this.alertButtonSelector = '#alertButton';
    this.timerAlertButtonSelector = '#timerAlertButton';
    this.confirmButtonSelector = '#confirmButton';
    this.promptButtonSelector = '#promtButton';
    this.confirmResultSelector = '#confirmResult';
    this.promptResultSelector = '#promptResult';
  }

  async gotoAlertsPage() {
    await this.goto('https://demoqa.com/alerts');
  }

  async clickAlertButton() {
    await this.click(this.alertButtonSelector);
  }

  async clickTimerAlertButton() {
    await this.click(this.timerAlertButtonSelector);
  }

  async clickConfirmButton() {
    await this.click(this.confirmButtonSelector);
  }

  async clickPromptButton() {
    await this.click(this.promptButtonSelector);
  }

  async acceptAlert() {
    await this.page.on('dialog', dialog => dialog.accept());
  }

  async dismissAlert() {
    await this.page.on('dialog', dialog => dialog.dismiss());
  }

  async acceptAlertWithText(text) {
    await this.page.on('dialog', dialog => dialog.accept(text));
  }

  async getAlertResult() {
    return await this.getText(this.confirmResultSelector);
  }

  async getPromptResult() {
    return await this.getText(this.promptResultSelector);
  }
}

module.exports = AlertsPage;

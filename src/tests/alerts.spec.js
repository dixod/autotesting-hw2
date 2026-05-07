const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const AlertsPage = require('../pages/AlertsPage');

async function triggerAndHandleDialog(page, action, handler) {
  const dialogPromise = page.waitForEvent('dialog').then(handler);
  await Promise.all([dialogPromise, action()]);
}

test.describe('Alerts Tests', () => {
  let page;
  let alertsPage;

  test.beforeEach(async ({ page: testPage }) => {
    page = testPage;
    alertsPage = new AlertsPage(page);
    await alertsPage.gotoAlertsPage();
  });

  test('Alert Button - Accept Alert', async () => {
    await triggerAndHandleDialog(page, () => alertsPage.clickAlertButton(), async dialog => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('You clicked a button');
      await dialog.accept();
    });
  });

  test('Timer Alert Button - Accept Delayed Alert', async () => {
    await triggerAndHandleDialog(page, () => alertsPage.clickTimerAlertButton(), async dialog => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('This alert appeared after 5 seconds');
      await dialog.accept();
    });
  });

  test('Confirm Button - Accept', async () => {
    await triggerAndHandleDialog(page, () => alertsPage.clickConfirmButton(), async dialog => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('Do you confirm action?');
      await dialog.accept();
    });

    const result = await alertsPage.getAlertResult();
    expect(result).toContain('Ok');
  });

  test('Prompt Button - Enter Text and Accept', async () => {
    const testText = faker.person.firstName();
    await triggerAndHandleDialog(page, () => alertsPage.clickPromptButton(), async dialog => {
      expect(dialog.type()).toBe('prompt');
      expect(dialog.message()).toBe('Please enter your name');
      await dialog.accept(testText);
    });

    const result = await alertsPage.getPromptResult();
    expect(result).toContain(testText);
  });

  test('Confirm Button - Dismiss', async () => {
    await triggerAndHandleDialog(page, () => alertsPage.clickConfirmButton(), async dialog => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('Do you confirm action?');
      await dialog.dismiss();
    });

    const result = await alertsPage.getAlertResult();
    expect(result).toContain('Cancel');
  });
});

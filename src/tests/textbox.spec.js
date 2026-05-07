const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const TextBoxPage = require('../pages/TextBoxPage');

const textBoxDataSets = [
  {
    name: 'with short generated addresses',
    currentAddress: () => faker.location.streetAddress(),
    permanentAddress: () => faker.location.streetAddress(),
  },
  {
    name: 'with long generated addresses',
    currentAddress: () => `${faker.location.streetAddress()}, ${faker.location.city()}, ${faker.location.country()}`,
    permanentAddress: () => `${faker.location.streetAddress()}, ${faker.location.city()}, ${faker.location.country()}`,
  },
];

test.describe('TextBox Tests', () => {
  let page;
  let textBoxPage;

  test.beforeEach(async ({ page: testPage }) => {
    page = testPage;
    textBoxPage = new TextBoxPage(page);
    await textBoxPage.gotoTextBoxPage();
  });

  for (const dataSet of textBoxDataSets) {
    test(`Fill All TextBox Fields and Submit ${dataSet.name}`, async () => {
      const fullName = faker.person.fullName();
      const email = faker.internet.email();
      const currentAddress = dataSet.currentAddress();
      const permanentAddress = dataSet.permanentAddress();

      await textBoxPage.fillFullName(fullName);
      await textBoxPage.fillEmail(email);
      await textBoxPage.fillCurrentAddress(currentAddress);
      await textBoxPage.fillPermanentAddress(permanentAddress);
      await textBoxPage.submitForm();

      const output = await textBoxPage.getOutput();
      expect(output).toContain(fullName);
      expect(output).toContain(email);
      expect(output).toContain(currentAddress);
      expect(output).toContain(permanentAddress);
    });
  }

  test('Submit TextBox With Invalid Email - Negative', async () => {
    const fullName = faker.person.fullName();
    const invalidEmail = faker.string.alpha(10);
    const currentAddress = faker.location.streetAddress();
    const permanentAddress = faker.location.streetAddress();

    await textBoxPage.fillFullName(fullName);
    await textBoxPage.fillEmail(invalidEmail);
    await textBoxPage.fillCurrentAddress(currentAddress);
    await textBoxPage.fillPermanentAddress(permanentAddress);
    await textBoxPage.submitForm();

    const hasValidationError = await textBoxPage.hasEmailValidationError();
    const isOutputVisible = await textBoxPage.isOutputVisible();
    expect(hasValidationError).toBeTruthy();
    expect(isOutputVisible).toBeFalsy();
  });
});

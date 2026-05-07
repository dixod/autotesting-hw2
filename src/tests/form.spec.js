const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const path = require('path');
const FormPage = require('../pages/FormPage');

const requiredFields = [
  { field: 'firstName', testName: 'Submit Form Without First Name - Negative' },
  { field: 'lastName', testName: 'Submit Form Without Last Name - Negative' },
  { field: 'gender', testName: 'Submit Form Without Gender - Negative' },
  { field: 'mobile', testName: 'Submit Form Without Mobile - Negative' },
];

function generateFormData() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    gender: 'Male',
    mobile: faker.string.numeric(10),
    dateOfBirth: '15 May 2000',
    expectedDateOfBirth: '15 May,2000',
    subject: 'Maths',
    hobbies: ['Sports', 'Reading'],
    picturePath: path.join(process.cwd(), 'package.json'),
    pictureName: 'package.json',
    currentAddress: faker.location.streetAddress(),
    state: 'NCR',
    city: 'Delhi',
  };
}

test.describe('Form Tests', () => {
  let page;
  let formPage;

  test.beforeEach(async ({ page: testPage }) => {
    page = testPage;
    formPage = new FormPage(page);
    await formPage.gotoFormPage();
  });

  test('Fill All Form Fields and Submit', async () => {
    const data = generateFormData();

    await formPage.fillFirstName(data.firstName);
    await formPage.fillLastName(data.lastName);
    await formPage.fillEmail(data.email);
    await formPage.selectGender(data.gender);
    await formPage.fillMobile(data.mobile);
    await formPage.fillDateOfBirth(data.dateOfBirth);
    await formPage.fillSubject(data.subject);
    await formPage.selectHobbies(data.hobbies);
    await formPage.uploadFile(data.picturePath);
    await formPage.fillCurrentAddress(data.currentAddress);
    await formPage.selectState(data.state);
    await formPage.selectCity(data.city);
    await formPage.submitForm();

    const result = await formPage.getSuccessMessage();
    expect(result).toContain(`${data.firstName} ${data.lastName}`);
    expect(result).toContain(data.email);
    expect(result).toContain(data.gender);
    expect(result).toContain(data.mobile);
    expect(result).toContain(data.expectedDateOfBirth);
    expect(result).toContain(data.subject);
    expect(result).toContain(data.hobbies.join(', '));
    expect(result).toContain(data.pictureName);
    expect(result).toContain(data.currentAddress);
    expect(result).toContain(`${data.state} ${data.city}`);
  });

  for (const { field, testName } of requiredFields) {
    test(testName, async () => {
      const data = generateFormData();

      await formPage.fillRequiredFields(data, field);
      await formPage.submitForm();

      await expect(page.locator('.modal-content')).not.toBeVisible();
    });
  }
});

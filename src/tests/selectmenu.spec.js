const { test, expect } = require('@playwright/test');
const SelectMenuPage = require('../pages/SelectMenuPage');

test.describe('SelectMenu Tests', () => {
  let page;
  let selectMenuPage;

  test.beforeEach(async ({ page: testPage }) => {
    page = testPage;
    selectMenuPage = new SelectMenuPage(page);
    await selectMenuPage.gotoSelectMenuPage();
  });

  test('Select Group 2 Option 1', async () => {
    await selectMenuPage.selectValue('Group 2, option 1');
    const selectedValue = await selectMenuPage.getSelectedValueText();
    expect(selectedValue).toBe('Group 2, option 1');
  });

  test('Select One - Other', async () => {
    await selectMenuPage.selectOne('Other');
    const selectedValue = await selectMenuPage.getSelectedOneText();
    expect(selectedValue).toBe('Other');
  });

  test('Old Style Select Menu - Green', async () => {
    await selectMenuPage.selectOldStyleMenu('Green');
    const selectedValue = await selectMenuPage.getOldStyleSelectedText();
    expect(selectedValue).toBe('Green');
  });

  test('Multiselect - Black and Blue', async () => {
    await selectMenuPage.selectMultipleOptions(['Black', 'Blue']);
    const selectedOptions = await selectMenuPage.getMultiSelectedValues();
    expect(selectedOptions).toEqual(expect.arrayContaining(['Black', 'Blue']));
  });

  test('Select Non-Existing Option - Negative', async () => {
    const initialValue = await selectMenuPage.getSelectedValueText();
    const optionExists = await selectMenuPage.isSelectValueOptionVisible('NonExistingOption');
    const selectedValue = await selectMenuPage.getSelectedValueText();

    expect(optionExists).toBeFalsy();
    expect(selectedValue).toBe(initialValue);
  });
});

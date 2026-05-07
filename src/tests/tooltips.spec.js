const { test, expect } = require('@playwright/test');
const TooltipsPage = require('../pages/TooltipsPage');

test.describe('Tooltips Tests', () => {
  test.describe.configure({ mode: 'serial' });

  let page;
  let tooltipsPage;

  test.beforeEach(async ({ page: testPage }) => {
    page = testPage;
    tooltipsPage = new TooltipsPage(page);
    await tooltipsPage.gotoTooltipsPage();
  });

  test('Check Button Tooltip Text', async () => {
    await tooltipsPage.hoverOnButton();
    const tooltipText = await tooltipsPage.getTooltipText();
    expect(tooltipText).toBe('You hovered over the Button');
  });

  test('Check TextField Tooltip Text', async () => {
    await tooltipsPage.hoverOnTextField();
    const tooltipText = await tooltipsPage.getTooltipText();
    expect(tooltipText).toBe('You hovered over the text field');
  });

  test('Check Contrary Text Tooltip', async () => {
    await tooltipsPage.hoverOnContraryText();
    const tooltipText = await tooltipsPage.getTooltipText();
    expect(tooltipText).toBe('You hovered over the Contrary');
  });

  test('Check Section Link Tooltip', async () => {
    await tooltipsPage.hoverOnSection();
    const tooltipText = await tooltipsPage.getTooltipText();
    expect(tooltipText).toBe('You hovered over the 1.10.32');
  });

  test('Tooltip Is Hidden Before Hover - Negative', async () => {
    const isTooltipVisible = await tooltipsPage.isTooltipVisible();
    expect(isTooltipVisible).toBeFalsy();
  });
});

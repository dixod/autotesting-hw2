const BasePage = require('./BasePage');

class FormPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstNameSelector = '#firstName';
    this.lastNameSelector = '#lastName';
    this.emailSelector = '#userEmail';
    this.currentAddressSelector = '#currentAddress';
    this.mobileSelector = '#userNumber';
    this.maleRadioSelector = '#gender-radio-1';
    this.femaleRadioSelector = '#gender-radio-2';
    this.otherRadioSelector = '#gender-radio-3';
    this.sportsCheckboxSelector = 'label[for="hobbies-checkbox-1"]';
    this.readingCheckboxSelector = 'label[for="hobbies-checkbox-2"]';
    this.musicCheckboxSelector = 'label[for="hobbies-checkbox-3"]';
    this.fileUploadSelector = '#uploadPicture';
    this.dateOfBirthSelector = '#dateOfBirthInput';
    this.subjectsSelector = '#subjectsInput';
    this.stateSelector = '#state';
    this.citySelector = '#city';
    this.submitButtonSelector = '#submit';
    this.successMessageSelector = '.modal-content';
  }

  async gotoFormPage() {
    await this.goto('https://demoqa.com/automation-practice-form');
  }

  async fillFirstName(firstName) {
    await this.fill(this.firstNameSelector, firstName);
  }

  async fillLastName(lastName) {
    await this.fill(this.lastNameSelector, lastName);
  }

  async fillEmail(email) {
    await this.fill(this.emailSelector, email);
  }

  async fillCurrentAddress(address) {
    await this.fill(this.currentAddressSelector, address);
  }

  async fillMobile(mobile) {
    await this.fill(this.mobileSelector, mobile);
  }

  async selectGender(gender) {
    if (gender === 'Male') {
      await this.page.locator(this.maleRadioSelector).check({ force: true });
    } else if (gender === 'Female') {
      await this.page.locator(this.femaleRadioSelector).check({ force: true });
    } else if (gender === 'Other') {
      await this.page.locator(this.otherRadioSelector).check({ force: true });
    }
  }

  async selectHobbies(hobbies) {
    for (const hobby of hobbies) {
      if (hobby === 'Sports') {
        await this.page.locator(this.sportsCheckboxSelector).click({ force: true });
      } else if (hobby === 'Reading') {
        await this.page.locator(this.readingCheckboxSelector).click({ force: true });
      } else if (hobby === 'Music') {
        await this.page.locator(this.musicCheckboxSelector).click({ force: true });
      }
    }
  }

  async uploadFile(filePath) {
    await this.page.locator(this.fileUploadSelector).first().setInputFiles(filePath);
  }

  async fillDateOfBirth(date) {
    await this.page.locator(this.dateOfBirthSelector).fill(date);
    await this.page.keyboard.press('Escape');
  }

  async fillSubject(subject) {
    const subjectInput = this.page.locator(this.subjectsSelector);
    await subjectInput.click();
    await subjectInput.fill('');
    await subjectInput.pressSequentially(subject, { delay: 50 });

    const subjectOption = this.page.locator('[id^="react-select-2-option-"]').filter({ hasText: subject }).first();
    await subjectOption.waitFor({ state: 'visible', timeout: 10000 });
    await subjectOption.click();
  }

  async selectState(state) {
    await this.page.locator(this.stateSelector).click();
    await this.page.getByText(state, { exact: true }).click();
  }

  async selectCity(city) {
    await this.page.locator(this.citySelector).click();
    await this.page.getByText(city, { exact: true }).click();
  }

  async submitForm() {
    await this.click(this.submitButtonSelector);
  }

  async isSuccessMessageVisible() {
    return await this.isVisible(this.successMessageSelector);
  }

  async getSuccessMessage() {
    return await this.getText(this.successMessageSelector);
  }

  async fillRequiredFields(data, skipField) {
    if (skipField !== 'firstName') {
      await this.fillFirstName(data.firstName);
    }

    if (skipField !== 'lastName') {
      await this.fillLastName(data.lastName);
    }

    if (skipField !== 'gender') {
      await this.selectGender(data.gender);
    }

    if (skipField !== 'mobile') {
      await this.fillMobile(data.mobile);
    }
  }
}

module.exports = FormPage;

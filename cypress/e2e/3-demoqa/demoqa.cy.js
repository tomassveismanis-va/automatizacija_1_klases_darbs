import { TextBoxPage } from '../../pageObjects/textBoxPage';
import { CheckboxPage } from '../../pageObjects/checkBoxPage';
import { RadioButtonPage } from '../../pageObjects/radioButtonPage';
import { ButtonPage } from '../../pageObjects/buttonPage';
import { WebTablesPage } from '../../pageObjects/webTablesPage';

describe('DEMOQA', () => {
  context('Text Box tests', () => {
    beforeEach(() => {
      TextBoxPage.visit();
    });

    it('Text Box', () => {
      // Set FullName field
      //cy.get('#userName').type('Pēteris Sprausliņš');
      TextBoxPage.fullNameField.type('Pēteris Sprausliņš');
      // Set Email field
      //cy.get('[id="userEmail"]').type('peteris67@gmail.com');
      TextBoxPage.emailField.type('peteris67@gmail.com');
      // Set Current Address field
      //cy.get('[id="currentAddress"]').type('Wall Street');
      TextBoxPage.currentAddress.type('Wall Street');
      // Set Permanent field
      //cy.get('[id="permanentAddress"]').type('Valmiera');
      TextBoxPage.permanentAddress.type('Valmiera');
      // Click Submit button
      //cy.get('[id="submit"]').click();
      TextBoxPage.submitButton.click();
      // Validate
      // Name:
      //cy.get('#name').should('have.text', 'Name:Pēteris Sprausliņš');
      TextBoxPage.outputName.should('have.text', 'Name:Pēteris Sprausliņš');
      // Email:
      //cy.get('[id="email"]').should('have.text', 'Email:peteris67@gmail.com');
      TextBoxPage.outputEmail.should('have.text', 'Email:peteris67@gmail.com');
      // Current Address:
      //cy.get('p#currentAddress').should('contain.text', 'Current Address :Wall Street');
      TextBoxPage.outputCurrentAddress.should('contain.text', 'Current Address :Wall Street');

      // Permanent Adress:
      //cy.get('[id="permanentAddress"]').should('have.text', 'Permananet Address :Valmiera');
      TextBoxPage.outputPermanentAddress.should('have.text', 'Permananet Address :Valmiera');
    });

    it('Text Box - Negative', () => {
      TextBoxPage.emailField.should('not.have.class', 'field-error');
      TextBoxPage.emailField.type('xxx@yyy@zzz.com');
      TextBoxPage.submitButton.click();
      TextBoxPage.emailField.should('have.class', 'field-error');
    });
  });

  context('Checkbox tests', () => {
    beforeEach(() => {
      CheckboxPage.visit();
    });

    it('Checkbox test', () => {
      // Expand Home
      CheckboxPage.expandFolder('Home');
      CheckboxPage.expandFolder('Downloads');
      //cy.get('.rc-tree-title').contains('Home').parent().parent().find('.rc-tree-switcher').click();

      //cy.get('.rc-tree-title').contains('Downloads').parent().parent().find('.rc-tree-switcher').click();
      // Expand Desktop
      CheckboxPage.expandFolder('Desktop');
      // Select Notes
      CheckboxPage.selectCheckbox('Notes');

      // Expand Documents
      CheckboxPage.expandFolder('Documents');
      // Expand Office
      CheckboxPage.expandFolder('Office');
      // Select Private
      CheckboxPage.selectCheckbox('Private');
      // Validate that we can see the message: You have selected : notes private
      // First version
      CheckboxPage.results.should('have.text', 'You have selected :notesprivate');
      // Second version
      CheckboxPage.textSuccess.should('contain.text', 'notes');
      CheckboxPage.textSuccess.should('contain.text', 'private');
    });

    it('Checkbox test - Select All', () => {
      CheckboxPage.expandFolder('Home');
      CheckboxPage.expandFolder('Desktop');
      CheckboxPage.expandFolder('Documents');
      CheckboxPage.expandFolder('WorkSpace');
      CheckboxPage.expandFolder('Office');
      CheckboxPage.expandFolder('Downloads');
      CheckboxPage.selectCheckbox('Home');
      //===========
      CheckboxPage.textSuccess.should('contain.text', 'home');
      CheckboxPage.textSuccess.should('contain.text', 'desktop');
      CheckboxPage.textSuccess.should('contain.text', 'documents');
      CheckboxPage.textSuccess.should('contain.text', 'downloads');
      CheckboxPage.textSuccess.should('contain.text', 'notes');
      CheckboxPage.textSuccess.should('contain.text', 'commands');
      CheckboxPage.textSuccess.should('contain.text', 'workspace');
      CheckboxPage.textSuccess.should('contain.text', 'office');
      CheckboxPage.textSuccess.should('contain.text', 'wordFile');
      CheckboxPage.textSuccess.should('contain.text', 'excelFile');
      CheckboxPage.textSuccess.should('contain.text', 'react');
      CheckboxPage.textSuccess.should('contain.text', 'angular');
      CheckboxPage.textSuccess.should('contain.text', 'veu');
      CheckboxPage.textSuccess.should('contain.text', 'public');
      CheckboxPage.textSuccess.should('contain.text', 'private');
      CheckboxPage.textSuccess.should('contain.text', 'classified');
      CheckboxPage.textSuccess.should('contain.text', 'general');
    });
  });

  context('Radio button tests', () => {
    beforeEach(() => {
      RadioButtonPage.visit();
    });

    it('Radio button test', () => {
      // Click on Yes Button
      RadioButtonPage.yesButton.click();
      // Validate that we see the message: You have selected Yes
      RadioButtonPage.message.should('have.text', 'You have selected Yes');
      RadioButtonPage.textSuccess.should('have.text', 'Yes');

      // Click on Impressive Button
      RadioButtonPage.impressiveButton.click();
      RadioButtonPage.message.should('have.text', 'You have selected Impressive');
      RadioButtonPage.textSuccess.should('have.text', 'Impressive');
      // Validate that we see the message: You have selected Impressive
      // Validate that No button is disabled
      RadioButtonPage.noButton.should('be.disabled');
    });
  });

  context('Button tests', () => {
    beforeEach(() => {
      //RadioButtonPage.visit();
      ButtonPage.visit();
    });

    it('Button test', () => {
      // Find selectors for
      // doubleClickMeButton
      // rightClickMeButton
      // clickMeButton
      cy.get('button').contains('Click Me').click();

      // Do the double click on doubleClickMeButton
      ButtonPage.doubleClickMeButton.dblclick();
      // Validate the message
      ButtonPage.doubleClickMessage.should('have.text', 'You have done a double click');

      // Do the right click on rightClickMeButton
      ButtonPage.rightClickMeButton.rightclick();
      // Validate the message
      ButtonPage.rightClickMessage.should('have.text', 'You have done a right click');

      // Do the click on clickMe button
      ButtonPage.clickMeButton.click();
      // Validate the message
      ButtonPage.dynamicClickMessage.should('have.text', 'You have done a dynamic click');
    });
  });

  context('Web Tables tests', () => {
    beforeEach(() => {
      //RadioButtonPage.visit();
      WebTablesPage.visit();
    });

    it.only('Web Table - Add', () => {
      const data = {
        firstName: 'John',
        lastName: 'Deez',
        email: 'johndeez@gmail.com',
        age: '69',
        salary: '10000',
        department: 'IT',
      };
      // Click on Add button
      WebTablesPage.addButton.click();
      // Set First name
      WebTablesPage.firstNameField.type(data.firstName);
      // Set Last name
      WebTablesPage.lastNameField.type(data.lastName);
      // Set Email
      WebTablesPage.emailField.type(data.email);
      // Set Age
      WebTablesPage.ageField.type(data.age);
      // Set Salary
      WebTablesPage.salaryField.type(data.salary);
      // Set Department
      WebTablesPage.departmentField.type(data.department);
      // Click Submit
      WebTablesPage.submitButton.click();
      // Validate that the newly created record appears in the table
      WebTablesPage.searchBox.type(data.email);
      WebTablesPage.rows.should('have.length', '1');
    });
  });
});

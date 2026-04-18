import { BasePage } from './basePage';
export class ButtonPage extends BasePage {
  static get url() {
    return '/buttons';
  }

  static get doubleClickMeButton() {
    return cy.get('#doubleClickBtn');
  }

  static get rightClickMeButton() {
    return cy.get('#rightClickBtn');
  }

  static get clickMeButton() {
    return cy
      .get('button')
      .contains('button', /^Click Me/);
  }

  static get doubleClickMessage() {
    return cy.get('#doubleClickMessage');

  }

  static get rightClickMessage() {
    return cy.get('#rightClickMessage');
  }

  static get dynamicClickMessage() {
    return cy.get('#dynamicClickMessage');
  }
}

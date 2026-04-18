import { BasePage } from "./basePage";
export class TextBoxPage extends BasePage{
    static get url() {
        return '/text-box';
    }

    static get fullNameField() {
        return cy.get('#userName');
    }

    static get emailField() {
        return cy.get('[id="userEmail"]');
    }

    static get currentAddress() {
        return cy.get('[id="currentAddress"]');
    }

    static get permanentAddress() {
        return cy.get('[id="permanentAddress"]');

    }

    static get outputName() {
        return cy.get('#name');
    }

    static get outputEmail() {
        return cy.get('[id="email"]');
    }

    static get outputCurrentAddress() {
        return cy.get('p#currentAddress');
    }

    static get outputPermanentAddress() {
        return cy.get('[id="permanentAddress"]');
    }



    }
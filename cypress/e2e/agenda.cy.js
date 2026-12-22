function addContact(name = 'Contato Teste') {
  cy.get('#name').type(name);
  cy.get('#email').type('teste@example.com');
  cy.get('#phone').type('11999999999');
  cy.get('.adicionar').click();
}

describe('Agenda de contatos local', () => {
  beforeEach(() => cy.visit('/'));

  it('inclui um contato', () => {
    addContact();
    cy.get('.contato').should('have.length', 1).and('contain.text', 'Contato Teste');
  });
  it('altera um contato existente', () => {
    addContact();
    cy.get('.edit').click();
    cy.get('#name').clear().type('Contato Alterado');
    cy.get('.alterar').click();
    cy.get('.contato').should('have.length', 1).and('contain.text', 'Contato Alterado');
  });
  it('remove somente o contato selecionado', () => {
    addContact('Primeiro Contato');
    addContact('Segundo Contato');
    cy.get('.delete').first().click();
    cy.get('.contato').should('have.length', 1).and('contain.text', 'Segundo Contato');
    cy.contains('Primeiro Contato').should('not.exist');
  });
  it('rejeita um formulário incompleto', () => {
    cy.get('#name').type('Contato incompleto');
    cy.get('.adicionar').click();
    cy.get('.contato').should('have.length', 0);
    cy.get('#email').then(input => expect(input[0].checkValidity()).to.equal(false));
  });
});

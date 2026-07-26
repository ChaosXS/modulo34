describe('Testes para a Agenda de Contatos', () => {
  beforeEach(() => {
    // Visita a página da aplicação antes de cada teste [1]
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Deve incluir um novo contato', () => {
    cy.get('input[type="text"]').type('Novo Contato Teste')
    cy.get('input[type="email"]').type('teste@ebac.com')
    cy.get('input[type="tel"]').type('11999999999')
    cy.get('.adicionar').click()
    
    // Verifica se o contato aparece na lista
    cy.contains('Novo Contato Teste').should('exist')
  })

  it('Deve alterar um contato existente', () => {
    // Clica no botão de editar do primeiro contato da lista [2]
    cy.get('.edit').first().click()
    
    // Limpa o nome e digita um novo
    cy.get('input[type="text"]').clear().type('Contato Alterado')
    cy.get('.alterar').click()
    
    // Verifica se a alteração foi salva
    cy.contains('Contato Alterado').should('exist')
  })

  it('Deve remover um contato da lista', () => {
    // Conta quantos contatos existem antes da remoção para validar [2]
    cy.get('.contato').then((contatosAntes) => {
      const quantidadeAntes = contatosAntes.length

      // Clica no botão de deletar do primeiro contato
      cy.get('.delete').first().click()

      // Verifica se a lista agora tem um contato a menos
      cy.get('.contato').should('have.length', quantidadeAntes - 1)
    })
  })
})
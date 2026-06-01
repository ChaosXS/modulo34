describe('Testes para a Agenda de Contatos', () => {
  beforeEach(() => {
    // Visita a página da aplicação antes de cada teste [1]
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Deve incluir um novo contato', () => {
    cy.get('input[type="text"]').type('João Silva')
    cy.get('input[type="email"]').type('joao@provedor.com')
    cy.get('input[type="tel"]').type('11988887777')
    cy.get('.adicionar').click()
    
    // Verifica se o contato aparece na lista
    cy.contains('João Silva').should('exist')
  })

  it('Deve alterar um contato existente', () => {
    // Clica no botão de editar do primeiro contato da lista
    cy.get('.edit').first().click()
    
    // Limpa o nome e digita um novo
    cy.get('input[type="text"]').clear().type('João Silva Alterado')
    cy.get('.alterar').click()
    
    // Verifica se a alteração foi salva
    cy.contains('João Silva Alterado').should('exist')
  })

  it('Deve remover um contato da lista', () => {
    // Captura o nome do primeiro contato para verificar sua ausência depois
    cy.get('.contato').first().find('h3').invoke('text').then((nome) => {
      // Clica no botão de remover (delete)
      cy.get('.delete').first().click()
      
      // Verifica se o contato não existe mais na página
      cy.contains(nome).should('not.exist')
    })
  })
})
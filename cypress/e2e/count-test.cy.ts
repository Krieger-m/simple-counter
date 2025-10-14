describe('Counter-test', () => {
  context('increase button increases the number',()=>{

    it('increases', () => {
      cy.visit('http://localhost:3000')
  
      cy.get('div')
        .should('contain', 0)
  
      cy.get('button')
        .contains(/increase/i)
        .click()
  
      cy.get('[data-test="valueDiv"]')
        .contains(1)
      
        cy.get('button')
        .contains(/increase/i)
        .click()
  
      cy.get('[data-test="valueDiv"]')
        .contains(2)
    })
  })

  context('decrease button decreases the number',()=>{

    it('decreases', () => {
      cy.visit('http://localhost:3000')
  
      cy.get('div')
        .should('contain', 0)
  
      cy.get('button')
        .contains(/decrease/i)
        .click()
  
      cy.get('[data-test="valueDiv"]')
        .contains(-1)
      
        cy.get('button')
        .contains(/decrease/i)
        .click()
  
      cy.get('[data-test="valueDiv"]')
        .contains(-2)
    })
  })
})
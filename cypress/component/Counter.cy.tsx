import Counter from "@/components/Counter"


describe('Counter.cy.tsx', () => {

  context('basic rendering capabilities', ()=>{

    beforeEach(()=>{
      cy.mount(<Counter />)
    })
    
    it('component renders successfull', () => {;
    })
  
    it('renders and contains a section ', () => {
      cy.get('section')
    })
    
    it('renders the number 0 ', () => {
      cy.get('section')
        .should('contain', 0)
      })
  
    it('has a attribute "data-test"', ()=>{
      cy.get('section')
        .should('have.attr', 'data-test')
    })
  })
  
  

  context('its elements', ()=>{
    
    beforeEach(()=>{
      cy.mount(<Counter />)
    })

    it('contains a <p> tag with content length > 5', ()=>{

      cy.get('p')
        .invoke('text')
        .then((content) => {
          expect(content.length).to.be.greaterThan(5);
        });

      
    })

    it('contains a <button> element with the text "increase"', ()=>{

      cy.get('button')
        .invoke('text')
        .then((content) => {
          expect(content).to.eq('increase');
        });

      
    })

    it('contains a <button> element with the text "decrease"', ()=>{

      cy.get('button')
        .invoke('text')
        .then((content) => {
          expect(content).to.eq('decrease');
        });

      
    })
  })

})
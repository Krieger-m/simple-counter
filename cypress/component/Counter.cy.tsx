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
  
  context('advanced rendering or functionality', ()=>{
    
    it('renders the passed CounterProps 5 ', () => {
      cy.mount(<Counter countValue={5}/>)
        .get('section')
        .should('contain', 5)
      })

      it('will be the next test', ()=>{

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
          console.log(content);
          expect(content.length).to.be.greaterThan(5);
        });

      
    })

    it('contains a <button> element with the text "count"', ()=>{

      cy.get('button')
        .invoke('text')
        .then((content) => {
          console.log(content);
          expect(content).to.eq('count');
        });

      
    })
  })

})
import Counter from "@/components/Counter"


describe('Counter.cy.tsx', () => {

  
  
  context('advanced rendering or functionality', ()=>{
    
    it('renders the passed CounterProps 5 ', () => {
      cy.mount(<Counter countValue={5}/>)
        .get('section')
        .should('contain', 5)
      })

    

  })

  
 

})
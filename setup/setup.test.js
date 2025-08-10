let animals = ['elephant','bear','zebra','tiger']
beforeAll(()=>{})     // this is something which is done before anything happens like the one thing which needs to happen only once 
beforeEach(()=>{
    animals=['elephant','bear','zebra','bear','tiger']       //this is what it means to do setting up whcih we are doing before
                                                            //each test
})
afterEach(()=>{})      // this is what we mean by tearing down which means what we are doing after each test 
describe("animals array",()=>{
    it("should add animal to end of array",()=>{
        animals.push("alligator")
        expect(animals[animals.length-1]).toBe("alligator")
    }),
    it("should add animal at start of array",()=>{
        animals.unshift("monkey")
        expect(animals[0]).toBe("monkey")         //this test manupilates the array
    }),
        it("have initial length of 4",()=>{
       
        expect(animals.length).toBe(5)            // because of the above the length of the array changes and hence this test fails 
    })                                            // before each handles it 
    
    
   })

   describe("testing something else",()=>{
    it("truth should be truthy",()=>{
        expect(true).toBeTruthy()                  // now as before each is at the top it will run for this describe as well 
                                                 //    we can put the  
    })
   })
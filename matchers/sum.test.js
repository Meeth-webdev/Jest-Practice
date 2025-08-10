import sum from "./sum.js"
describe("example 1",()=>{
    it("adds 1+2 =3",()=>{
const result =sum(1,2)
expect(result).toBe(3)
})
 it("object assignment",()=>{
    const obj={}
    expect(obj).toEqual({})
 })
})

describe("truthy or falsey",()=>{
  it("null",()=>{
    const n=null
    expect(n).toBeFalsy()
    expect(n).not.toBeTruthy()    //doing multiple toBe in one it is not what we should do 
    expect(n).toBeNull()
  })
})

describe("numbers",()=>{
    it("two plus two",()=>{
        const value=2*2
        expect (value).toBe(4)
        expect(value).toBeGreaterThan(5)

    })
    it("adding floats",()=>{
        const value=0.1+0.2
        expect(value).toBeCloseTo(0.299999)
    })
})

describe("strings",()=>{
    it("there is no I in team",()=>{
        expect("team").toMatch(/I/) // this has a regular expression 
    })
})

//for arrays
describe("arrays",()=>{
    const shoppingLists=[
        'diapers','kleenax','paper towels','trash bags'
    ]
    expect(shoppingLists).toContain("trash bags")
})

//exception matcher

function compilesCode(){
    throw new Error("you are using the wrong JDK")
}
describe("exeptions",()=>{
    it("compiling comppiles code ",()=>{
        expect(()=>compilesCode()).toThrow(Error)
    })
})


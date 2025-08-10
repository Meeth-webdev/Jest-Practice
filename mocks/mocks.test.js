import { jest } from '@jest/globals';

// const forEach=(items,callback)=>{
//     for(let i=0;i<items.length;i++){
//         callback(items[i])
//     }

// }

// it("mock callback",()=>{
//     const mockCallback=jest.fn(x=>42+x); //creates a mock function 

//     forEach([0,1],mockCallback)             // so rather than making a actual callback we make a mock callback and use it 
//     expect(mockCallback.mock.calls.length).toBe(2)
//     expect(mockCallback.mock.calls[0][0]).toBe(0)            // this returns the array of all the calls which are made and hence above the length is checked 
//     expect(mockCallback.mock.calls[1][0]).toBe(1)            // this returns the array of all the calls which are made and hence above the length is checked 

// })

it('spying on a method of an object',()=>{
    const video={
        play(){
            return true;
        }
    }
    const spy=jest.spyOn(video,'play')  // the spy on tell to watch this function to jest as video is a function just cant infer to it directly 
    video.play();
    expect(spy).toHaveBeenCalled()  //this checks weather the function was actually called or not 
    spy.mockRestore()
})
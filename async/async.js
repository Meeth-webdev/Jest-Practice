import axios from "axios";

export default async function fetchData(id){
    const results=await axios.get(`https://jsonplaceholder.typicode.com/todos/${id}`)
    return results.data
}
fetchData(1)


import axios from "axios"

export const searchCompanies = async(query:string) => {
    const data = await axios.get(`https://jsonplaceholder.typicode.com/todos/${query}`);
    return data;
}
import { baseURL } from "../config/api";

export const fetchCategory = async() =>{
   try {
       const res = await fetch(`${baseURL}/categories`,{
         method: "GET"
       });
       if(res.status === 200){
         const resData = await res.json();
         return resData;
       }
   } catch (error) {
        console.error(error); 
        throw error;
   }
}

export const createCategory = async(categoryName: string) => {
  try {
       const res = await fetch(`${baseURL}/categories`,{
         method: "POST",
         headers: {"Content-Type": "application/json"},
         body: JSON.stringify({
           categoryName: categoryName
         })
       });
       if(res.status === 201){
        return true;
       }
       else{
        return false;
       }
   } catch (error) {
        console.error(error); 
        throw error;
   }
}

export const updateCategory = async(categoryName: string, id: number) => {
  try {
    const res = await fetch(`${baseURL}/categories/${id}`, {
       method: "PUT",
       headers: {"Content-Type": "application/json"},
         body: JSON.stringify({
           categoryName: categoryName
         })
    });
    if(res.status === 200){
        return true;
       }
       else{
        return false;
       }
  } catch (error) {
     console.error(error); 
     throw error;
  }
}

export const deleteCategory = async(id: number) => {
  try {
    const res = await fetch(`${baseURL}/categories/${id}`, {
       method: "DELETE"
    });
    if(res.status === 200){
        return true;
       }
       else{
        return false;
       }
  } catch (error) {
     console.error(error); 
     throw error;
  }
}
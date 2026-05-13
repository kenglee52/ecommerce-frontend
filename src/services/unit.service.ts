import { baseURL } from "../config/api";

export const fetchUnit = async() =>{
   try {
       const res = await fetch(`${baseURL}/units`,{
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

export const createUnit = async(unitName: string) => {
  try {
       const res = await fetch(`${baseURL}/units`,{
         method: "POST",
         headers: {"Content-Type": "application/json"},
         body: JSON.stringify({
           unitName: unitName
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

export const updateUnit = async(unitName: string, id: number) => {
  try {
    const res = await fetch(`${baseURL}/units/${id}`, {
       method: "PUT",
       headers: {"Content-Type": "application/json"},
         body: JSON.stringify({
           unitName: unitName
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

export const deleteUnit = async(id: number) => {
  try {
    const res = await fetch(`${baseURL}/units/${id}`, {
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
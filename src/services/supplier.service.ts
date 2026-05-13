import { baseURL } from "../config/api";

export const fetchSupplier = async() =>{
  try {
      const res = await fetch(`${baseURL}/suppliers`,{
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

export const createSupplier = async(supplierName: string, supplierLastname: string, supplierGender: string, contact: string) => {
  try {
       const res = await fetch(`${baseURL}/suppliers`,{
         method: "POST",
         headers: {"Content-Type": "application/json"},
         body: JSON.stringify({
          supplierName,
          supplierLastname,
          supplierGender,
          contact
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

export const updateSupplier = async(supplierName: string, supplierLastname: string, supplierGender: string, contact: string, id: number) => {
  try {
    const res = await fetch(`${baseURL}/suppliers/${id}`, {
       method: "PUT",
       headers: {"Content-Type": "application/json"},
         body: JSON.stringify({
          supplierName,
          supplierLastname,
          supplierGender,
          contact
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

export const deleteSupplier = async(id: number) => {
  try {
    const res = await fetch(`${baseURL}/suppliers/${id}`, {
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
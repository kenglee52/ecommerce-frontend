import { baseURL } from "../config/api";

export const createOrder = async (productID: number, receiptID: number, quantity: number, total: number) => {
   try {
         const res = await fetch(`${baseURL}/orders`, {
            method: "POST",
            headers: {
               "Content-Type": "application/json"
            },
            body: JSON.stringify({
               productID: productID,
               receiptID: receiptID,
               quantity: quantity,
               total: total  
            })
         });
         if(res.status === 201){
            const data = await res.json();
            return data;
         }
   } catch (error) {
      console.log(error);
      return null;
   }
}
export const fetchOrder = async () => {
   try {
         const res = await fetch(`${baseURL}/orders`, {
            method: "GET",
            headers: {
               "Content-Type": "application/json"
            }
         });
         if(res.status === 200){
            const data = await res.json();
            return data;
         }
   } catch (error) {
      console.log(error);
      // return empty array so callers can safely iterate
      return [];
   }
   // if response not 200, return empty array to avoid nulls
   return [];
}
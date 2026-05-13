import { baseURL } from "../config/api";

export const createReceipt = async (userID: number, amount: number, logistic: string) => {
   try {
         const res = await fetch(`${baseURL}/receipts`, {
            method: "POST",
            headers: {
               "Content-Type": "application/json"
            },
            body: JSON.stringify({
               userID: userID,
               amount: amount,
               logistic: logistic,
               status: ""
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

export const fetchReceipt = async () => {
   try {
         const res = await fetch(`${baseURL}/receipts`);
         if(res.status === 200){
              const data = await res.json();
              return data;
         }
   } catch (error) {
      console.log(error);
      return null;  
   }
}
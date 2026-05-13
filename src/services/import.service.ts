import { baseURL } from "../config/api";

export const createImport = async (supplierID: number, userID: number, importAmount: number) => {
   try{
    const res = await fetch(`${baseURL}/imports`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            supplierID: supplierID,
            userID: userID,
            importAmount: importAmount,
        }),
    });
    if(res.status === 201){
         const resData = await res.json();
         return resData;
    }
   }catch(error){
    console.log(error);
   }
}

export const fetchImport = async () => {
    try{
        const res = await fetch(`${baseURL}/imports`);
        if(res.status === 200){
             const resData = await res.json();
             return resData;
        }
    }catch(error){
        console.log(error);
    }
}
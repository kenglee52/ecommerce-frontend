import { baseURL } from "../config/api";
export const createDetail = async (importID: number, productID: number, importQuantity: number, importTotal: number) => {
    try {
        const res = await fetch(`${baseURL}/details`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                importID: importID,
                productID: productID,
                importQuantity: importQuantity,
                importTotal: importTotal,
            }),
        });
        if (res.status === 201) {
            return true;
        } else {
            return false;
        }
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const fetchDetail = async() => {
    try {
       const res = await fetch(`${baseURL}/details`,{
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
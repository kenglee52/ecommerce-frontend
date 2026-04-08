import { baseURL } from "../config/api";

export const login = async(tel: string, password: string) =>{
   try {
      const res = await fetch(`${baseURL}/login`,{
         method: "POST",
         headers: {
            "Content-Type": "application/json"
         },
         body: JSON.stringify({
            tel: tel,
            password: password  
         })
      });
      if(res.status === 200){
         const resData = await res.json();
         console.log(resData.userID);
         localStorage.setItem("userID", resData.userID);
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
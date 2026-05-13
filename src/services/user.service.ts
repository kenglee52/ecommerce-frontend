import { baseURL } from "../config/api";

export const fetchUser = async() =>{
   try {
       const res = await fetch(`${baseURL}/users`,{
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

export const fetchUserById = async(id: number) => {
   try {
       const res = await fetch(`${baseURL}/users/${id}`,{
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

export const createUser = async(name:string, lastname: string, gender:string, tel: string, email:string, password: string, role: string) =>{
   try {
         const res = await fetch(`${baseURL}/users`, {
            method: "POST",
            headers: {
                  "Content-Type": "application/json"
            },
            body: JSON.stringify({
                  name: name,
                  lastname: lastname,
                  gender: gender,
                  tel: tel,
                  email: email,
                  password: password,
                  role: role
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


export const deleteUser = async(id: number) =>{
  try {
      const res = await fetch(`${baseURL}/users/${id}`, {
         method: "DELETE",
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

export const updateUser = async(id: number, name: string, lastname: string, gender: string, tel: string, email: string, password: string, role: string) =>{
   try {
      const res = await fetch(`${baseURL}/users/${id}`, {
         method: "PUT",
         headers: {
            "Content-Type": "application/json"
         },
         body: JSON.stringify({
            name: name,
            lastname: lastname,
            gender: gender,
            tel: tel, 
            email: email,
            password: password,
            role: role
         })
      });
      if(res.status === 200){
         return true
      }
      else{
         return false;
      }
   } catch (error) {
      console.error(error);
      throw error;
   }
}